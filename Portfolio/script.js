
// Initialize Supabase client
// REPLACE THESE WITH YOUR ACTUAL SUPABASE URL AND KEY
const supabaseUrl = 'https://shivyhgxkjnggprntlrn.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNoaXZ5aGd4a2puZ2dwcm50bHJuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM4OTk1NjksImV4cCI6MjA3OTQ3NTU2OX0.96eSm71p3KFla-uXIH8HlY0jPMLIWOTMfaBl6mjtyxM';
const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);

// Handle Contact Form Submission
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const phone = formData.get('number'); // Matches 'name="number"' in HTML
        const email = formData.get('email');
        const message = formData.get('message');

        try {
            const { data, error } = await supabaseClient
                .from('messages')
                .insert([
                    { name: name, phone: phone, email: email, message: message },
                ]);

            if (error) throw error;

            alert('Message sent successfully!');
            contactForm.reset();
        } catch (error) {
            console.error('Error sending message:', error);
            alert('Failed to send message: ' + error.message);
        }
    });
}

// Function to fetch and display messages (for messages.html)
async function fetchMessages() {
    const messagesContainer = document.getElementById('messages-container');
    if (!messagesContainer) return;

    try {
        const { data: messages, error } = await supabaseClient
            .from('messages')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;

        messagesContainer.innerHTML = '';

        if (messages.length === 0) {
            messagesContainer.innerHTML = '<p>No messages found.</p>';
            return;
        }

        messages.forEach(msg => {
            const messageDiv = document.createElement('div');
            messageDiv.classList.add('message-card');
            messageDiv.innerHTML = `
                <h3>${msg.name}</h3>
                <p><strong>Email:</strong> ${msg.email}</p>
                <p><strong>Phone:</strong> ${msg.phone}</p>
                <p><strong>Message:</strong> ${msg.message}</p>
                <small>${new Date(msg.created_at).toLocaleString()}</small>
                <hr>
            `;
            messagesContainer.appendChild(messageDiv);
        });

    } catch (error) {
        console.error('Error fetching messages:', error);
        messagesContainer.innerHTML = '<p>Error loading messages.</p>';
    }
}

// Check if we are on the messages page
if (document.getElementById('messages-container')) {
    fetchMessages();
}
