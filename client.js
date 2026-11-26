const chat = document.getElementById('chat');
const nameInput = document.getElementById('nameInput');
const msgInput = document.getElementById('msgInput');
const sendBtn = document.getElementById('sendBtn');
const statusBadge = document.getElementById('status');

const socket = new WebSocket(`ws://${window.location.host}`);

socket.onopen = () => {
    statusBadge.textContent = 'Онлайн';
    statusBadge.classList.remove('bg-indigo-500', 'bg-rose-500');
    statusBadge.classList.add('bg-emerald-500');
};

socket.onclose = () => {
    statusBadge.textContent = 'Відключено';
    statusBadge.classList.remove('bg-indigo-500', 'bg-emerald-500');
    statusBadge.classList.add('bg-rose-500');
};

socket.onmessage = (event) => {
    const data = JSON.parse(event.data);
    renderMessege(data);
};

function renderMessege({ username, text, time}) {
    const isMe = username === (nameInput.value.trim() || 'Гість');

    const wrapper = document.createElement('div');
    wrapper.className = `flex flex-col ${isMe ? 'items-end' : 'items-start'}`;

    wrapper.innerHTML = `
        <div class='text-xs text-slate-400 mb-1 px-1'>${username} • ${time}</div>
        <div class='px-4 py-2 rounded-2xl max-w-[80%] text-sm shadow-sm ${
            isMe
            ? 'bg-indigo-600 text-white rounded-br-none'
            : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none'
        }'>
            ${text}
        </div>
    `;

    chat.appendChild(wrapper);
    chat.scrollTop = chat.scrollHeight;
}

function sendMessage() {
    const username = nameInput.value.trim() || 'Гість';
    const text = msgInput.value.trim();

    if (text && socket.readyState === WebSocket.OPEN) {
        socket.send(JSON.stringify({ username, text}));
        msgInput.value = '';
        msgInput.focus();
    }
}

sendBtn.addEventListener('click', sendMessage);
msgInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendMessage();
});