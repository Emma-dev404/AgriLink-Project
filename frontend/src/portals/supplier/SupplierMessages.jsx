
import React, { useState } from 'react';

function SupplierMessages() {
  const [search, setSearch] = useState('');
  const [activeChat, setActiveChat] = useState(1);
  const [newMessage, setNewMessage] = useState('');

  const [conversations, setConversations] = useState([
    {
      id: 1,
      name: 'Green Valley Farm',
      initials: 'GV',
      lastMessage: 'When can you deliver the fertilizer?',
      time: '10:45 AM',
      unread: 2,
      online: true,
      messages: [
        {
          id: 1,
          sender: 'buyer',
          text: 'Hello, I am interested in your organic fertilizer.',
          time: '10:20 AM'
        },
        {
          id: 2,
          sender: 'supplier',
          text: 'Hello! Thank you for your interest. How many bags do you need?',
          time: '10:25 AM'
        },
        {
          id: 3,
          sender: 'buyer',
          text: 'I would like to order 20 bags.',
          time: '10:35 AM'
        },
        {
          id: 4,
          sender: 'buyer',
          text: 'When can you deliver the fertilizer?',
          time: '10:45 AM'
        }
      ]
    },
    {
      id: 2,
      name: 'Fresh Mart Limited',
      initials: 'FM',
      lastMessage: 'Thank you for the quotation.',
      time: 'Yesterday',
      unread: 0,
      online: false,
      messages: [
        {
          id: 1,
          sender: 'buyer',
          text: 'Can you supply farm tools in bulk?',
          time: 'Yesterday'
        },
        {
          id: 2,
          sender: 'supplier',
          text: 'Yes, we have several farm tools available.',
          time: 'Yesterday'
        },
        {
          id: 3,
          sender: 'buyer',
          text: 'Thank you for the quotation.',
          time: 'Yesterday'
        }
      ]
    },
    {
      id: 3,
      name: 'Agro Solutions Ltd',
      initials: 'AS',
      lastMessage: 'Do you have irrigation kits available?',
      time: 'Yesterday',
      unread: 1,
      online: true,
      messages: [
        {
          id: 1,
          sender: 'buyer',
          text: 'Do you have irrigation kits available?',
          time: 'Yesterday'
        }
      ]
    },
    {
      id: 4,
      name: 'Farmers Cooperative',
      initials: 'FC',
      lastMessage: 'We will confirm the order shortly.',
      time: 'Monday',
      unread: 0,
      online: false,
      messages: [
        {
          id: 1,
          sender: 'buyer',
          text: 'We are interested in your agricultural supplies.',
          time: 'Monday'
        },
        {
          id: 2,
          sender: 'supplier',
          text: 'Thank you! We look forward to working with you.',
          time: 'Monday'
        },
        {
          id: 3,
          sender: 'buyer',
          text: 'We will confirm the order shortly.',
          time: 'Monday'
        }
      ]
    }
  ]);

  const selectedConversation = conversations.find(
    (conversation) => conversation.id === activeChat
  );

  const filteredConversations = conversations.filter(
    (conversation) =>
      conversation.name.toLowerCase().includes(search.toLowerCase())
  );

  const sendMessage = (e) => {
    e.preventDefault();

    if (!newMessage.trim() || !selectedConversation) return;

    const message = {
      id: Date.now(),
      sender: 'supplier',
      text: newMessage.trim(),
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === activeChat
          ? {
              ...conversation,
              messages: [...conversation.messages, message],
              lastMessage: message.text,
              time: message.time,
              unread: 0
            }
          : conversation
      )
    );

    setNewMessage('');
  };

  const openConversation = (id) => {
    setActiveChat(id);

    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === id
          ? { ...conversation, unread: 0 }
          : conversation
      )
    );
  };

  return (
    <div>

      {/* HEADER */}
      <div className="mb-4">
        <h3 className="fw-bold mb-1">Messages</h3>
        <p className="text-muted mb-0">
          Communicate with buyers and manage your business conversations.
        </p>
      </div>

      {/* MESSAGING INTERFACE */}
      <div
        className="card border-0 shadow-sm overflow-hidden"
        style={{ height: '680px' }}
      >

        <div className="row g-0 h-100">

          {/* CONVERSATION SIDEBAR */}
          <div
            className="col-12 col-md-4 border-end h-100"
            style={{ overflowY: 'auto' }}
          >

            <div className="p-3 border-bottom">

              <h5 className="fw-bold mb-3">
                Conversations
              </h5>

              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-search"></i>
                </span>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search buyers..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

              </div>

            </div>

            {filteredConversations.map((conversation) => (

              <button
                key={conversation.id}
                type="button"
                onClick={() => openConversation(conversation.id)}
                className={`w-100 text-start border-0 border-bottom p-3 ${
                  activeChat === conversation.id
                    ? 'bg-success-subtle'
                    : 'bg-white'
                }`}
              >

                <div className="d-flex align-items-center gap-3">

                  <div
                    className="rounded-circle bg-success text-white d-flex align-items-center justify-content-center fw-bold flex-shrink-0"
                    style={{
                      width: '45px',
                      height: '45px'
                    }}
                  >
                    {conversation.initials}
                  </div>

                  <div className="flex-grow-1 overflow-hidden">

                    <div className="d-flex justify-content-between">
                      <strong className="text-dark text-truncate">
                        {conversation.name}
                      </strong>

                      <small className="text-muted">
                        {conversation.time}
                      </small>
                    </div>

                    <div className="d-flex justify-content-between align-items-center mt-1">

                      <small className="text-muted text-truncate pe-2">
                        {conversation.lastMessage}
                      </small>

                      {conversation.unread > 0 && (
                        <span className="badge bg-success rounded-pill">
                          {conversation.unread}
                        </span>
                      )}

                    </div>

                  </div>

                </div>

              </button>

            ))}

            {filteredConversations.length === 0 && (
              <div className="text-center p-4 text-muted">
                No conversations found.
              </div>
            )}

          </div>

          {/* CHAT WINDOW */}
          <div className="col-12 col-md-8 d-flex flex-column h-100">

            {selectedConversation ? (
              <>

                {/* CHAT HEADER */}
                <div className="p-3 border-bottom d-flex align-items-center gap-3">

                  <div
                    className="rounded-circle bg-success text-white d-flex align-items-center justify-content-center fw-bold"
                    style={{
                      width: '45px',
                      height: '45px'
                    }}
                  >
                    {selectedConversation.initials}
                  </div>

                  <div>
                    <h6 className="fw-bold mb-0">
                      {selectedConversation.name}
                    </h6>

                    <small className="text-muted">
                      {selectedConversation.online
                        ? 'Buyer • Online'
                        : 'Buyer'}
                    </small>
                  </div>

                  <div className="ms-auto text-success">
                    <i className="bi bi-chat-square-text fs-5"></i>
                  </div>

                </div>

                {/* MESSAGES */}
                <div
                  className="flex-grow-1 p-4"
                  style={{
                    overflowY: 'auto',
                    backgroundColor: '#f8faf8'
                  }}
                >

                  {selectedConversation.messages.map((message) => (

                    <div
                      key={message.id}
                      className={`d-flex mb-3 ${
                        message.sender === 'supplier'
                          ? 'justify-content-end'
                          : 'justify-content-start'
                      }`}
                    >

                      <div
                        className={`p-3 rounded-3 shadow-sm ${
                          message.sender === 'supplier'
                            ? 'bg-success text-white'
                            : 'bg-white text-dark'
                        }`}
                        style={{ maxWidth: '75%' }}
                      >

                        <p className="mb-1">
                          {message.text}
                        </p>

                        <small
                          className={
                            message.sender === 'supplier'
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

                {/* MESSAGE INPUT */}
                <form
                  onSubmit={sendMessage}
                  className="p-3 border-top bg-white"
                >

                  <div className="input-group">

                    <input
                      type="text"
                      className="form-control"
                      placeholder="Type your message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                    />

                    <button
                      type="submit"
                      className="btn btn-success"
                      disabled={!newMessage.trim()}
                    >
                      <i className="bi bi-send me-2"></i>
                      Send
                    </button>

                  </div>

                </form>

              </>
            ) : (

              <div className="h-100 d-flex flex-column justify-content-center align-items-center text-muted">

                <i className="bi bi-chat-dots display-3 mb-3"></i>

                <h5>Select a conversation</h5>

                <p>Choose a buyer to start messaging.</p>

              </div>

            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default SupplierMessages;
