
const API = '/api/v1/hall-bookings';

const $ = id => document.getElementById(id);

const form = $('bookingForm');
const submitButton = form.querySelector('[type="submit"]');

let currentRows = [];

// Set minimum event date to today
function todayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

$('eventDate').min = todayIso();

// Display messages
function notify(message, error = false) {
    $('message').textContent = message;
    $('message').style.color = error ? 'red' : 'green';
}

// API communication
async function api(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(options.headers || {})
        }
    });

    if (!response.ok) {
        let message = `Request failed: ${response.status}`;

        try {
            const data = await response.json();
            message = data.message || data.error || message;
        } catch {}

        throw new Error(message);
    }

    if (response.status === 204) return null;

    return response.json();
}

// Prevent HTML injection in table
function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>'"]/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
    })[c]);
}

// Display all bookings
function renderBookings(rows) {
    currentRows = rows;

    if (!rows.length) {
        $('bookingRows').innerHTML =
            '<tr><td colspan="8">No booking records found.</td></tr>';
        return;
    }

    $('bookingRows').innerHTML = rows.map((b, i) => `
        <tr>
            <td>${b.bookingId ?? i + 1}</td>
            <td>${escapeHtml(b.customerName)}</td>
            <td>${escapeHtml(b.hallName)}</td>
            <td>${escapeHtml(b.eventDate)}</td>
            <td>${b.hallCapacity}</td>
            <td>₹${Number(b.rentAmount).toLocaleString('en-IN')}</td>
            <td>${escapeHtml(b.bookingStatus)}</td>
            <td>
                <button type="button"
                    onclick="editBooking(${Number(b.bookingId)})">
                    Edit
                </button>
                <button type="button"
                    onclick="deleteBooking(${Number(b.bookingId)})">
                    Delete
                </button>
            </td>
        </tr>
    `).join('');
}

// Load bookings from database through REST API
async function loadAll() {
    try {
        const rows = await api(API);
        renderBookings(rows);
    } catch (error) {
        notify(error.message, true);
        $('bookingRows').innerHTML =
            '<tr><td colspan="8">Unable to load bookings.</td></tr>';
    }
}

// Create / Update booking
form.addEventListener('submit', async event => {
    event.preventDefault();

    const id = $('bookingId').value;

    const payload = {
        customerName: $('customerName').value.trim(),
        hallName: $('hallName').value,
        eventDate: $('eventDate').value,
        hallCapacity: Number($('hallCapacity').value),
        rentAmount: Number($('rentAmount').value),
        bookingStatus: $('bookingStatus').value
    };

    // Frontend validation
    if (payload.eventDate < todayIso()) {
        notify('Event date must be today or in the future.', true);
        return;
    }

    if (payload.hallCapacity <= 50) {
        notify('Hall capacity must be greater than 50.', true);
        return;
    }

    if (payload.rentAmount <= 0) {
        notify('Rent amount must be greater than zero.', true);
        return;
    }

    submitButton.disabled = true;

    try {
        await api(
            id ? `${API}/${id}` : API,
            {
                method: id ? 'PUT' : 'POST',
                body: JSON.stringify(payload)
            }
        );

        notify(id
            ? 'Booking updated successfully!'
            : 'Booking created successfully!');

        form.reset();
        $('bookingId').value = '';
        $('eventDate').min = todayIso();
        submitButton.textContent = 'Save Booking';

        await loadAll();

    } catch (error) {
        notify(error.message, true);
    } finally {
        submitButton.disabled = false;
    }
});

// Edit booking
window.editBooking = async id => {
    try {
        const b = await api(`${API}/${id}`);

        $('bookingId').value = b.bookingId;
        $('customerName').value = b.customerName;
        $('hallName').value = b.hallName;
        $('eventDate').value = b.eventDate;
        $('hallCapacity').value = b.hallCapacity;
        $('rentAmount').value = b.rentAmount;
        $('bookingStatus').value = b.bookingStatus;

        submitButton.textContent = 'Update Booking';

        window.scrollTo({ top: 0, behavior: 'smooth' });

    } catch (error) {
        notify(error.message, true);
    }
};

// Delete booking
window.deleteBooking = async id => {
    if (!confirm('Are you sure you want to delete this booking?')) {
        return;
    }

    try {
        await api(`${API}/${id}`, {
            method: 'DELETE'
        });

        notify('Booking deleted successfully!');
        await loadAll();

    } catch (error) {
        notify(error.message, true);
    }
};

// Clear form
$('clearButton').addEventListener('click', () => {
    form.reset();
    $('bookingId').value = '';
    $('eventDate').min = todayIso();
    submitButton.textContent = 'Save Booking';
    notify('');
});

// Refresh bookings
$('refreshButton').addEventListener('click', loadAll);

// Initial loading
loadAll();
