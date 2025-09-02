import React from 'react';

const Home = () => {
  return (
    <div className="relative text-white h-screen rounded-sm w-screen bg-[url('https://i.pinimg.com/1200x/0e/0d/36/0e0d3680cc0ecd7446ccb8aeed5ab21e.jpg')] bg-cover">
      <div className="absolute inset-0 backdrop-blur-sm">
        <div className="fixed left-0 top-0 h-full w-64 z-20 flex flex-col justify-between bg-white/10 backdrop-blur-lg border-r border-white/20 shadow-lg px-6 py-6">
        
          {/* Logo/Header */}
          <div>
            <div className="flex items-center gap-2 mb-7">
              <svg className="w-9 h-9" fill="#fff" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 0.312l29.213 27.381c0 0 0.552 0.771-0.161 1.536s-1.651 0.109-1.651 0.109zM8.677 3.057l22.683 20.849c0 0 0.547 0.771-0.167 1.536-0.715 0.765-1.647 0.109-1.647 0.109zM2.584 8.927l22.676 20.855c0 0 0.552 0.765-0.161 1.531-0.713 0.771-1.645 0.109-1.645 0.109zM16.011 5.416l15.849 14.568c0 0 0.385 0.537-0.115 1.073s-1.152 0.079-1.152 0.079zM4.588 15.729l15.849 14.568c0 0 0.38 0.536-0.12 1.072-0.5 0.537-1.145 0.079-1.145 0.079zM23.505 8.817l7.235 6.604c0 0 0.187 0.256-0.057 0.505-0.251 0.251-0.573 0.037-0.573 0.037zM8.24 22.973l7.229 6.611c0 0 0.192 0.249-0.053 0.499-0.249 0.256-0.572 0.037-0.572 0.037z"></path>
              </svg>
              <h1 className="text-2xl font-bold">Axora</h1>
            </div>
            <input
              type="text"
              placeholder="Search chats"
              className="w-full mb-6 px-4 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur placeholder:text-white/70 text-sm focus:outline-none focus:ring-2 focus:ring-white/30"
            />
            <nav className="flex flex-col gap-3 mb-8">
              <SidebarItem  label="Home" />
              <SidebarItem  label="Templates" />
              <SidebarItem  label="Explore" />
              <SidebarItem  label="History" />
              <SidebarItem  label="Wallet" />
            </nav>
            <div className="mb-4">
              <div className="font-medium text-[13px] mb-2 text-white/80">Tomorrow</div>
              <div className="text-[12px] text-white/60 mb-1 truncate">What’s one lesson life has taught you r…</div>
              <div className="text-[12px] text-white/60 mb-1 truncate">What’s one mistake that taught you a val…</div>
              <div className="text-[12px] text-white/60 mb-3 truncate">What’s one goal that excites you the mos…</div>
              
              <div className="font-medium text-[13px] mb-2 text-white/80">10 daysAgo</div>
              <div className="text-[12px] text-white/60 mb-1 truncate">If animals could talk, which one would be…</div>
              <div className="text-[12px] text-white/60 mb-1 truncate">What’s one word to describe your day?</div>
              <div className="text-[12px] text-white/60 mb-1 truncate">What’s one habit you want to break?</div>
            </div>
          </div>
          
          {/* Account section (No margin at bottom) */}
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-xl rounded-lg border border-white/10 shadow px-4 py-3">
            <img
              src="https://psn-rsc.prod.dl.playstation.net/psn-rsc/avatar/UP4293/CUSA09626_00-AV00000000000006_B9388DD50C70DDA561E5_l.png"
              alt="User"
              className="w-10 h-10 rounded-full border border-white/20"
            />
            <div className="flex flex-col justify-center text-white">
              <span className="font-medium text-[15px]">Utkarsh Sahu</span>
              <span className="text-xs text-white/60">Free Plan</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Sidebar item reusable component
function SidebarItem({ icon, label }) {
  return (
    <button className="w-full flex items-center gap-3 py-2 px-3 rounded hover:bg-white/20 transition duration-150 text-white/90 text-[15px] font-medium">
      <span className="text-xl">{icon}</span> {label}
    </button>
  );
}

export default Home;
