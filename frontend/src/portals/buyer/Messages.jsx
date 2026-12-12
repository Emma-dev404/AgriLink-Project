
import React, { useMemo, useState } from 'react';

function Messages() {
  const [search, setSearch] = useState('');
  const [activeChat, setActiveChat] = useState(1);
  const [messageInput, setMessageInput] = useState('');

  const [conversations, setConversations] = useState([
    {
      id: 1,
      name: 'Green Valley Farm',
      contact: 'Peter Mwangi',
      initials: 'GV',
      product: 'Fresh Red Tomatoes',
      time: '10:45 AM',
      unread: 2,
      messages: [
        {
          id: 1,
          text: 'Hello! Thank you for your interest in our tomatoes.',
          sender: 'them',
          time: '10:30 AM',
        },
        {
          id: 2,
          text: 'Are the tomatoes available in bulk?',
          sender: 'me',
          time: '10:35 AM',
        },
        {
          id: 3,
          text: 'Yes, we currently have 500kg available.',
          sender: 'them',
          time: '10:45 AM',
        },
      ],
    },
    {
      id: 2,
      name: 'Sunrise Fresh Farm',
      contact: 'Mary Wanjiku',
      initials: 'SF',
      product: 'Fresh Carrots',
      time: 'Yesterday',
      unread: 1,
      messages: [
        {
          id: 1,
          text: 'Good morning! We have fresh carrots available.',
          sender: 'them',
          time: 'Yesterday',
        },
        {
          id: 2,
          text: 'What is your minimum order quantity?',
          sender: 'me',
          time: 'Yesterday',
        },
      ],
    },
    {
      id: 3,
      name: 'Nakuru Produce Suppliers',
      contact: 'James Otieno',
      initials: 'NP',
      product: 'Irish Potatoes',
      time: 'Monday',
      unread: 0,
      messages: [
        {
          id: 1,
          text: 'Your order is being prepared for collection.',
          sender: 'them',
          time: 'Monday',
        },
      ],
    },
    {
      id: 4,
      name: 'County Fresh Produce',
      contact: 'Sarah Chebet',
      initials: 'CF',
      product: 'Dry Maize',
      time: 'Sunday',
      unread: 0,
      messages: [
        {
          id: 1,
          text: 'Thank you for shopping with us!',
          sender: 'them',
          time: 'Sunday',
        },
      ],
    },
  ]);

  const filteredConversations = useMemo(() => {
    return conversations.filter(chat =>
      chat.name.toLowerCase().includes(search.toLowerCase()) ||
      chat.contact.toLowerCase().includes(search.toLowerCase()) ||
      chat.product.toLowerCase().includes(search.toLowerCase())
    );
  }, [conversations, search]);

  const selectedChat = conversations.find(chat => chat.id === activeChat);

  const selectConversation = id => {
    setActiveChat(id);

    setConversations(previous =>
      previous.map(chat =>
        chat.id === id ? { ...chat, unread: 0 } : chat
      )
    );
  };

  const sendMessage = e => {
    e.preventDefault();

    if (!messageInput.trim() || !selectedChat) return;

    const newMessage = {
      id: Date.now(),
      text: messageInput.trim(),
      sender: 'me',
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setConversations(previous =>
      previous.map(chat =>
        chat.id === activeChat
          ? {
              ...chat,
              messages: [...chat.messages, newMessage],
              time: 'Now',
            }
          : chat
      )
    );

    setMessageInput('');
  };

  const totalUnread = conversations.reduce(
    (total, chat) => total + chat.unread,
    0
  );

  return (
    <div className="container-fluid py-4 px-3 px-lg-4">

      <div className="mb-4">
        <h3 className="fw-bold mb-1">Messages</h3>
        <p className="text-muted mb-0">
          Communicate with farmers and suppliers directly.
        </p>
      </div>

      <div
        className="card border-0 shadow-sm overflow-hidden"
        style={{ height: '650px' }}
      >
        <div className="row g-0 h-100">

          {/* Conversations Sidebar */}
          <div
            className="col-12 col-md-4 col-lg-4 border-end bg-white"
            style={{ height: '100%', overflowY: 'auto' }}
          >
            <div className="p-3 border-bottom">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold mb-0">Inbox</h5>
                {totalUnread > 0 && (
                  <span className="badge bg-success rounded-pill">
                    {totalUnread} unread
                  </span>
                )}
              </div>

              <input
                type="text"
                className="form-control"
                placeholder="Search conversations..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            {filteredConversations.map(chat => (
              <button
                key={chat.id}
                type="button"
                onClick={() => selectConversation(chat.id)}
                className={`w-100 text-start border-0 border-bottom p-3 ${
                  activeChat === chat.id ? 'bg-success-subtle' : 'bg-white'
                }`}
              >
                <div className="d-flex align-items-center gap-3">
                  <div
                    className="rounded-circle bg-success text-white d-flex align-items-center justify-content-center fw-bold flex-shrink-0"
                    style={{ width: '45px', height: '45px' }}
                  >
                    {chat.initials}
                  </div>

                  <div className="flex-grow-1 overflow-hidden">
                    <div className="d-flex justify-content-between gap-2">
                      <strong className="text-dark text-truncate">
                        {chat.name}
                      </strong>
                      <small className="text-muted">{chat.time}</small>
                    </div>

                    <small className="text-muted d-block text-truncate">
                      {chat.messages[chat.messages.length - 1]?.text}
                    </small>

                    <small className="text-success">
                      {chat.product}
                    </small>
                  </div>

                  {chat.unread > 0 && (
                    <span className="badge bg-success rounded-pill">
                      {chat.unread}
                    </span>
                  )}
                </div>
              </button>
            ))}

            {filteredConversations.length === 0 && (
              <p className="text-center text-muted p-4">
                No conversations found.
              </p>
            )}
          </div>

          {/* Chat Area */}
          <div className="col-12 col-md-8 col-lg-8 d-flex flex-column bg-light h-100">

            {selectedChat ? (
              <>
                {/* Chat Header */}
                <div className="bg-white border-bottom p-3">
                  <div className="d-flex align-items-center gap-3">
                    <div
                      className="rounded-circle bg-success text-white d-flex align-items-center justify-content-center fw-bold"
                      style={{ width: '45px', height: '45px' }}
                    >
                      {selectedChat.initials}
                    </div>

                    <div>
                      <h6 className="fw-bold mb-0">
                        {selectedChat.name}
                      </h6>
                      <small className="text-muted">
                        Contact: {selectedChat.contact}
                      </small>
                    </div>

                    <div className="ms-auto text-success">
                      <i className="bi bi-chat-dots fs-4"></i>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div
                  className="flex-grow-1 p-3 p-lg-4"
                  style={{ overflowY: 'auto' }}
                >
                  <div className="text-center mb-4">
                    <span className="badge bg-white text-muted border">
                      Conversation about {selectedChat.product}
                    </span>
                  </div>

                  {selectedChat.messages.map(message => (
                    <div
                      key={message.id}
                      className={`d-flex mb-3 ${
                        message.sender === 'me'
                          ? 'justify-content-end'
                          : 'justify-content-start'
                      }`}
                    >
                      <div
                        className={`p-3 rounded-3 shadow-sm ${
                          message.sender === 'me'
                            ? 'bg-success text-white'
                            : 'bg-white text-dark'
                        }`}
                        style={{ maxWidth: '75%' }}
                      >
                        <p className="mb-1">{message.text}</p>
                        <small
                          className={
                            message.sender === 'me'
                              ? 'text-white-50'
                              : 'text-muted'
                          }
                        >
                          {message.time}
                        </small>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <form
                  onSubmit={sendMessage}
                  className="bg-white border-top p-3"
                >
                  <div className="input-group">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Type your message..."
                      value={messageInput}
                      onChange={e => setMessageInput(e.target.value)}
                    />

                    <button
                      type="submit"
                      className="btn btn-success"
                      disabled={!messageInput.trim()}
                    >
                      <i className="bi bi-send me-1"></i>
                      Send
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="d-flex flex-grow-1 justify-content-center align-items-center text-center p-4">
                <div>
                  <i className="bi bi-chat-square-text display-3 text-muted"></i>
                  <h5 className="fw-bold mt-3">Select a Conversation</h5>
                  <p className="text-muted">
                    Choose a farmer or supplier to start chatting.
                  </p>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      <div className="alert alert-info border-0 mt-4">
        <i className="bi bi-info-circle me-2"></i>
        Messages are currently demonstration data stored in page state.
        Real-time messaging will be connected to the AgriLink backend later.
      </div>

    </div>
  );
}

export default Messages;
