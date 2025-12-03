document.addEventListener("DOMContentLoaded", function () {
    const loading = document.getElementById("loading");
    const errorBox = document.getElementById("error");
    const table = document.getElementById("bookTable");
    const tbody = document.getElementById("bookBody");

    fetch("http://localhost:8000/api/books")
        .then(response => response.json())
        .then(result => {
            loading.style.display = "none";

            if (!result.success) {
                errorBox.style.display = "block";
                errorBox.textContent = result.message ?? "Gagal mengambil data.";
                return;
            }

            table.style.display = "table";
            const data = result.data;

            data.forEach(item => {
                let row = `
                    <tr>
                        <td><span class="badge badge-id">${item.id}</span></td>
                        <td>${item.title}</td>
                        <td>${item.author}</td>
                        <td><span class="badge badge-year">${item.year}</span></td>
                    </tr>
                `;
                tbody.innerHTML += row;
            });
        })
        .catch(() => {
            loading.style.display = "none";
            errorBox.style.display = "block";
            errorBox.textContent = "Terjadi kesalahan saat menghubungi API.";
        });
});