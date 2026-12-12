
import React, { useState } from 'react';

function Messages() {
  const [activeChat, setActiveChat] = useState(1);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');

  const [chats, setChats] = useState([
    {
      id: 1,
      name: 'Green Basket Supermarket',
      initials: 'GB',
      color: 'success',
      time: '10:45 AM',
      unread: 2,
      messages: [
        { id: 1, sender: 'buyer', text: 'Hello! Are your fresh tomatoes still available?', time: '10:30 AM' },
        { id: 2, sender: 'farmer', text: 'Yes, we currently have fresh tomatoes available.', time: '10:35 AM' },
        { id: 3, sender: 'buyer', text: 'Great! I would like to order 100 kilograms.', time: '10:45 AM' }
      ]
    },
    {
      id: 2,
      name: 'Fresh Mart Retailers',
      initials: 'FM',
      color: 'primary',
      time: 'Yesterday',
      unread: 0,
      messages: [
        { id: 1, sender: 'buyer', text: 'Do you supply carrots in bulk?', time: 'Yesterday' },
        { id: 2, sender: 'farmer', text: 'Yes, bulk orders are welcome.', time: 'Yesterday' }
      ]
    },
    {
      id: 3,
      name: 'Sunrise Hotels',
      initials: 'SH',
      color: 'warning',
      time: 'Yesterday',
      unread: 0,
      messages: [
        { id: 1, sender: 'buyer', text: 'We are interested in purchasing cabbages regularly.', time: 'Yesterday' }
      ]
    },
    {
      id: 4,
      name: 'County Fresh Produce',
      initials: 'CF',
      color: 'info',
      time: '09 Dec',
      unread: 0,
      messages: [
        { id: 1, sender: 'buyer', text: 'Thank you for the previous delivery.', time: '09 Dec' }
      ]
    }
  ]);

  const selectedChat = chats.find(chat => chat.id === activeChat);

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(search.toLowerCase())
  );

  const sendMessage = (e) => {
    e.preventDefault();

    if (!message.trim() || !selectedChat) return;

    const newMessage = {
      id: Date.now(),
      sender: 'farmer',
      text: message.trim(),
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    setChats(previous =>
      previous.map(chat =>
        chat.id === activeChat
          ? {
              ...chat,
              messages: [...chat.messages, newMessage],
              time: 'Now'
            }
          : chat
      )
    );

    setMessage('');
  };

  const openChat = (chat) => {
    setActiveChat(chat.id);

    setChats(previous =>
      previous.map(item =>
        item.id === chat.id
          ? { ...item, unread: 0 }
          : item
      )
    );
  };

  return (
    <div className="container-fluid p-3 p-md-4">

      {/* HEADER */}
      <div className="mb-4">
        <h3 className="fw-bold mb-1">Messages</h3>
        <p className="text-muted mb-0">
          Communicate with buyers and manage your conversations.
        </p>
      </div>

      {/* MESSAGES AREA */}
      <div
        className="card border-0 shadow-sm overflow-hidden"
        style={{ height: 'calc(100vh - 190px)', minHeight: '550px' }}
      >
        <div className="row g-0 h-100">

          {/* CONVERSATION LIST */}
          <div className="col-md-4 col-lg-3 border-end h-100 d-flex flex-column">

            <div className="p-3 border-bottom">
              <h5 className="fw-bold mb-3">Conversations</h5>

              <div className="input-group">
                <span className="input-group-text bg-light border-0">
                  <i className="bi bi-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control bg-light border-0"
                  placeholder="Search buyers..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="overflow-auto flex-grow-1">
              {filteredChats.map(chat => (
                <button
                  type="button"
                  key={chat.id}
                  onClick={() => openChat(chat)}
                  className={`btn w-100 text-start rounded-0 border-0 border-bottom p-3 ${
                    activeChat === chat.id ? 'bg-success-subtle' : 'bg-white'
                  }`}
                >
                  <div className="d-flex align-items-center gap-2">
                    <div
                      className={`rounded-circle bg-${chat.color} text-white d-flex align-items-center justify-content-center fw-bold flex-shrink-0`}
                      style={{ width: '42px', height: '42px' }}
                    >
                      {chat.initials}
                    </div>

                    <div className="flex-grow-1 overflow-hidden">
                      <div className="d-flex justify-content-between gap-2">
                        <strong className="text-truncate small">
                          {chat.name}
                        </strong>
                        {chat.unread > 0 && (
                          <span className="badge bg-success rounded-pill">
                            {chat.unread}
                          </span>
                        )}
                      </div>

                      <div className="d-flex justify-content-between gap-2 mt-1">
                        <small className="text-muted text-truncate">
                          {chat.messages[chat.messages.length - 1]?.text}
                        </small>
                        <small className="text-muted flex-shrink-0">
                          {chat.time}
                        </small>
                      </div>
                    </div>
                  </div>
                </button>
              ))}

              {filteredChats.length === 0 && (
                <p className="text-muted text-center p-3">
                  No conversations found.
                </p>
              )}
            </div>
          </div>

          {/* CHAT WINDOW */}
          <div className="col-md-8 col-lg-9 h-100 d-flex flex-column">

            {selectedChat ? (
              <>
                {/* CHAT HEADER */}
                <div className="p-3 border-bottom d-flex align-items-center gap-3">
                  <div
                    className={`rounded-circle bg-${selectedChat.color} text-white d-flex align-items-center justify-content-center fw-bold`}
                    style={{ width: '42px', height: '42px' }}
                  >
                    {selectedChat.initials}
                  </div>

                  <div>
                    <h6 className="fw-bold mb-0">
                      {selectedChat.name}
                    </h6>
                    <small className="text-success">
                      Buyer conversation
                    </small>
                  </div>
                </div>

                {/* CHAT MESSAGES */}
                <div className="flex-grow-1 overflow-auto p-3 p-md-4 bg-light">
                  {selectedChat.messages.map(item => (
                    <div
                      key={item.id}
                      className={`d-flex mb-3 ${
                        item.sender === 'farmer'
                          ? 'justify-content-end'
                          : 'justify-content-start'
                      }`}
                    >
                      <div
                        className={`p-3 rounded-3 shadow-sm ${
                          item.sender === 'farmer'
                            ? 'bg-success text-white'
                            : 'bg-white text-dark'
                        }`}
                        style={{ maxWidth: '75%' }}
                      >
                        <p className="mb-1">{item.text}</p>
                        <small
                          className={
                            item.sender === 'farmer'
                              ? 'text-white-50'
                              : 'text-muted'
                          }
                        >
                          {item.time}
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
                      value={message}
                      onChange={e => setMessage(e.target.value)}
                    />

                    <button
                      type="submit"
                      className="btn btn-success"
                      disabled={!message.trim()}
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
                <p>Choose a buyer to view messages.</p>
              </div>
            )}

          </div>
        </div>
      </div>

      <p className="text-muted small mt-3">
        <i className="bi bi-info-circle me-1"></i>
        Messages are currently demonstration data. Real-time communication will be connected later.
      </p>

    </div>
  );
}

export default Messages;
