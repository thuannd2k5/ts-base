const fetchUser = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos");
    const data = await res.json();
    if (data.length) {
        const tbody = document.querySelector("#user tbody");
        data.forEach((user, index) => {
            tbody.innerHTML += `
            <tr>
                <td>${user.id}</td>
                <td>${user.userId}</td>
                <td>${user.title}</td>
                <td>${user.completed}</td>
            </tr>
            `;
        });
    }
    console.log("check data >>> ", data);
};
fetchUser();
export {};
