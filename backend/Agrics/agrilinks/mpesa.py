
import base64
from datetime import datetime
from decimal import Decimal, InvalidOperation

import requests

from django.conf import settings
from requests.auth import HTTPBasicAuth


# ==========================================
# M-PESA CONFIGURATION
# ==========================================

def get_mpesa_base_url():
    """Return the correct Safaricom API environment URL."""

    if settings.MPESA_ENVIRONMENT == "production":
        return "https://api.safaricom.co.ke"

    return "https://sandbox.safaricom.co.ke"


# ==========================================
# ACCESS TOKEN
# ==========================================

def get_mpesa_access_token():
    """Generate an OAuth access token from Safaricom Daraja."""

    consumer_key = settings.MPESA_CONSUMER_KEY
    consumer_secret = settings.MPESA_CONSUMER_SECRET

    if not consumer_key or not consumer_secret:
        raise ValueError(
            "M-Pesa Consumer Key or Consumer Secret is missing."
        )

    url = f"{get_mpesa_base_url()}/oauth/v1/generate"

    try:
        response = requests.get(
            url,
            params={
                "grant_type": "client_credentials"
            },
            auth=HTTPBasicAuth(
                consumer_key,
                consumer_secret
            ),
            timeout=30
        )

        response.raise_for_status()

        data = response.json()

        access_token = data.get("access_token")

        if not access_token:
            raise RuntimeError(
                "Safaricom did not return an access token."
            )

        return access_token

    except requests.RequestException as error:
        raise RuntimeError(
            "Could not authenticate with Safaricom Daraja."
        ) from error


# ==========================================
# PHONE NUMBER VALIDATION
# ==========================================

def normalize_mpesa_phone(phone):
    """Convert Kenyan phone numbers to 254XXXXXXXXX format."""

    phone = (
        str(phone)
        .strip()
        .replace(" ", "")
        .replace("-", "")
    )

    if phone.startswith("+254"):
        phone = phone[1:]

    elif phone.startswith("0") and len(phone) == 10:
        phone = "254" + phone[1:]

    elif phone.startswith("254") and len(phone) == 12:
        pass

    else:
        raise ValueError(
            "Enter a valid Kenyan phone number."
        )

    if len(phone) != 12 or not phone.isdigit():
        raise ValueError(
            "Enter a valid Kenyan phone number."
        )

    if phone[3] not in ("1", "7"):
        raise ValueError(
            "Enter a valid Kenyan mobile number."
        )

    return phone


# ==========================================
# M-PESA STK PUSH
# ==========================================

def initiate_stk_push(amount, phone, account_reference):
    """Send an M-Pesa STK Push request to Safaricom."""

    if not settings.MPESA_CALLBACK_URL:
        raise ValueError(
            "M-Pesa callback URL has not been configured."
        )

    if not settings.MPESA_SHORTCODE or not settings.MPESA_PASSKEY:
        raise ValueError(
            "M-Pesa shortcode or passkey is missing."
        )

    phone_number = normalize_mpesa_phone(phone)

    try:
        amount = Decimal(str(amount))

    except (InvalidOperation, TypeError, ValueError) as error:
        raise ValueError(
            "Invalid M-Pesa payment amount."
        ) from error

    if not amount.is_finite() or amount < 1:
        raise ValueError(
            "M-Pesa payments must be at least KES 1."
        )

    if amount != amount.to_integral_value():
        raise ValueError(
            "M-Pesa payments must be a whole KES amount."
        )

    # Get Safaricom access token
    access_token = get_mpesa_access_token()

    # Generate timestamp
    timestamp = datetime.now().strftime(
        "%Y%m%d%H%M%S"
    )

    shortcode = str(settings.MPESA_SHORTCODE)
    passkey = settings.MPESA_PASSKEY

    # Generate STK Push password
    password_string = (
        shortcode + passkey + timestamp
    )

    password = base64.b64encode(
        password_string.encode("utf-8")
    ).decode("utf-8")

    # Prepare STK Push payload
    payload = {
        "BusinessShortCode": shortcode,
        "Password": password,
        "Timestamp": timestamp,
        "TransactionType": "CustomerPayBillOnline",
        "Amount": int(amount),
        "PartyA": phone_number,
        "PartyB": shortcode,
        "PhoneNumber": phone_number,
        "CallBackURL": settings.MPESA_CALLBACK_URL,
        "AccountReference": str(account_reference)[:12],
        "TransactionDesc": "AgriLink Order",
    }

    url = (
        f"{get_mpesa_base_url()}"
        "/mpesa/stkpush/v1/processrequest"
    )

    try:
        response = requests.post(
            url,
            json=payload,
            headers={
                "Authorization": f"Bearer {access_token}",
                "Content-Type": "application/json",
            },
            timeout=30,
        )

        if not response.ok:
            raise RuntimeError(
                f"Daraja returned HTTP {response.status_code}: "
                f"{response.text[:1000]}"
            )

        data = response.json()

    except requests.RequestException as error:
        raise RuntimeError(
            "Could not communicate with Safaricom STK Push service."
        ) from error

    except ValueError as error:
        raise RuntimeError(
            "Safaricom returned an invalid response."
        ) from error

    # Check Safaricom response
    if data.get("ResponseCode") != "0":
        raise RuntimeError(
            data.get("ResponseDescription")
            or data.get("errorMessage")
            or "Safaricom did not accept the STK Push request."
        )

    checkout_id = data.get("CheckoutRequestID")

    if not checkout_id:
        raise RuntimeError(
            "Safaricom did not return a Checkout Request ID."
        )

    return data
