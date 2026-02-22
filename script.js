// Function to generate the QR Code
function generateQR() {
    const title = document.getElementById('seminarTitle').value;
    const speaker = document.getElementById('speakerName').value;
    const qrDiv = document.getElementById('qrcode');

    if (title === "" || speaker === "") {
        alert("Please enter seminar details first!");
        return;
    }

    // Clear previous QR
    qrDiv.innerHTML = "";

    // Create QR Code (Data is the title of the seminar)
    new QRCode(qrDiv, {
        text: title,
        width: 150,
        height: 150
    });
}

// Function to simulate a student scanning the code
function simulateScan() {
    const student = document.getElementById('studentName').value;
    const matric = document.getElementById('matricNum').value; // Grab Matric Number
    const seminar = document.getElementById('seminarTitle').value;
    const logList = document.getElementById('logList');

    if (student === "" || matric === "") {
        alert("Please enter both your Name and Matric Number!");
        return;
    }
   
    if (seminar === "") {
        alert("No active seminar QR to scan!");
        return;
    }

    const now = new Date();
    const timeLabel = now.getHours() + ":" + now.getMinutes().toString().padStart(2, '0');
   
    // Updated display to show Matric Number
    const li = document.createElement('li');
    li.innerHTML = `<strong>${student} (${matric})</strong> checked into <em>${seminar}</em> at ${timeLabel}`;
   
    logList.prepend(li);
    alert("Check-in Successful for " + student);
}

function downloadReport() {
    const logItems = document.querySelectorAll('#logList li');
   
    // Updated CSV Headers to include Matric Number
    let csvContent = "Student Name,Matric Number,Seminar,Time\n";

    logItems.forEach((item) => {
        // This regex cleans the text to separate Name, Matric, Seminar, and Time
        // It looks for the brackets () we used in the display
        let row = item.innerText.replace(" (", ",").replace(") checked into ", ",").replace(" at ", ",");
        csvContent += row + "\n";
    });

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = "Final_Attendance_Report.csv";
    link.click();
}