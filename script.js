document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const contactList = document.getElementById('contactList');
    const searchInput = document.getElementById('searchInput');
    const addBtn = document.getElementById('addBtn');
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;

    // State
    let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
    let isEditing = false;
    let currentEditId = null;

    // Theme State
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark') {
        body.classList.add('dark-theme');
        updateThemeIcon(true);
    }

    // Initial Render
    renderContacts();

    // Event Listeners
    contactForm.addEventListener('submit', handleFormSubmit);
    searchInput.addEventListener('input', handleSearch);
    themeToggle.addEventListener('click', toggleTheme);

    // Theme Handler
    function toggleTheme() {
        body.classList.toggle('dark-theme');
        const isDark = body.classList.contains('dark-theme');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        updateThemeIcon(isDark);
    }

    function updateThemeIcon(isDark) {
        const icon = themeToggle.querySelector('i');
        if (isDark) {
            icon.className = 'ri-sun-line';
        } else {
            icon.className = 'ri-moon-line';
        }
    }

    // Form Handler
    function handleFormSubmit(e) {
        e.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const phone = phoneInput.value.trim();

        if (validateInputs(name, email, phone)) {
            if (isEditing) {
                updateContact(currentEditId, name, email, phone);
            } else {
                addContact(name, email, phone);
            }
            resetForm();
        }
    }

    // Add Contact
    function addContact(name, email, phone) {
        const newContact = {
            id: Date.now(),
            name,
            email,
            phone
        };
        contacts.push(newContact);
        saveContacts();
        renderContacts();
    }

    // Update Contact
    function updateContact(id, name, email, phone) {
        contacts = contacts.map(contact =>
            contact.id === id ? { ...contact, name, email, phone } : contact
        );
        saveContacts();
        // Reset edit state
        isEditing = false;
        currentEditId = null;
        addBtn.innerHTML = '<i class="ri-add-line"></i> Add Contact';
        addBtn.style.background = 'var(--primary-color)'; // Reset to original color
        renderContacts();
    }

    // Delete Contact
    window.deleteContact = function (id) {
        if (confirm('Are you sure you want to delete this contact?')) {
            contacts = contacts.filter(contact => contact.id !== id);
            saveContacts();
            renderContacts();
        }
    };

    // Edit Contact
    window.editContact = function (id) {
        const contact = contacts.find(c => c.id === id);
        if (contact) {
            nameInput.value = contact.name;
            emailInput.value = contact.email;
            phoneInput.value = contact.phone;

            isEditing = true;
            currentEditId = id;
            addBtn.innerHTML = '<i class="ri-save-line"></i> Update Contact';
            addBtn.style.background = 'var(--warning-color)'; // Change color to indicate edit mode

            // Scroll to form if on mobile
            if (window.innerWidth <= 768) {
                contactForm.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    // Render Contacts
    function renderContacts(filterText = '') {
        contactList.innerHTML = '';

        const filteredContacts = contacts.filter(contact =>
            contact.name.toLowerCase().includes(filterText.toLowerCase()) ||
            contact.email.toLowerCase().includes(filterText.toLowerCase())
        );

        if (filteredContacts.length === 0) {
            contactList.innerHTML = `
                <li style="text-align: center; color: var(--text-secondary); padding: 20px; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%;">
                    <i class="ri-user-unfollow-line" style="font-size: 2rem; margin-bottom: 10px; opacity: 0.5;"></i>
                    <p>No contacts found.</p>
                </li>
            `;
            return;
        }

        filteredContacts.forEach(contact => {
            const li = document.createElement('li');
            li.className = 'contact-item';
            li.innerHTML = `
                <div class="contact-info">
                    <h3>${escapeHtml(contact.name)}</h3>
                    <div class="contact-detail">
                        <i class="ri-mail-line"></i> ${escapeHtml(contact.email)}
                    </div>
                    <div class="contact-detail">
                        <i class="ri-phone-line"></i> ${escapeHtml(contact.phone)}
                    </div>
                </div>
                <div class="contact-actions">
                    <button class="btn-icon btn-edit" onclick="editContact(${contact.id})" title="Edit">
                        <i class="ri-edit-line"></i>
                    </button>
                    <button class="btn-icon btn-delete" onclick="deleteContact(${contact.id})" title="Delete">
                        <i class="ri-delete-bin-line"></i>
                    </button>
                </div>
            `;
            contactList.appendChild(li);
        });
    }

    // Search Handler
    function handleSearch(e) {
        renderContacts(e.target.value.trim());
    }

    // Save to LocalStorage
    function saveContacts() {
        localStorage.setItem('contacts', JSON.stringify(contacts));
    }

    // Reset Form
    function resetForm() {
        nameInput.value = '';
        emailInput.value = '';
        phoneInput.value = '';
        if (isEditing) {
            isEditing = false;
            currentEditId = null;
            addBtn.innerHTML = '<i class="ri-add-line"></i> Add Contact';
            addBtn.style.background = 'var(--primary-color)';
        }
    }

    // Validation
    function validateInputs(name, email, phone) {
        if (!name || !email || !phone) {
            alert('Please fill in all fields.');
            return false;
        }
        // Basic email regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return false;
        }
        return true;
    }

    // Utility: Prevention of XSS
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
});
