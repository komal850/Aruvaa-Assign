function previewEmail() {
    const name = document.querySelector('input[name="name"]').value;
    const position = document.querySelector('input[name="position"]').value;
    const status = document.querySelector('input[name="status"]:checked');

    if (!name || !position || !status) {
        alert("Please fill all fields before preview.");
        return;
    }

    let message = "";

    if (status.value === "selected") {
        message = `Dear ${name},<br><br>
        Congratulations! You have been selected for the position of <b>${position}</b>.<br>
        Our HR team will contact you shortly.<br><br>
        Best Regards,<br>HR Team`;
    } else {
        message = `Dear ${name},<br><br>
        Thank you for applying for the position of <b>${position}</b>.<br>
        We regret to inform you that you were not selected at this time.<br><br>
        Best Regards,<br>HR Team`;
    }

    document.getElementById("previewBox").innerHTML = message;
}