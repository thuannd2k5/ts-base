export { };

interface IUSer {
    id: number;
    userId: number;
    title: string;
    completed: boolean
}
const fetchUser = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos");
    const data = await res.json() as IUSer[];

    if (data.length) {
        const tbody = document.querySelector("#user tbody");

        data.forEach((user, index) => {
            tbody!.innerHTML += `
            <tr>
                <td>${user.id}</td>
                <td>${user.userId}</td>
                <td>${user.title}</td>
                <td>${user.completed}</td>
            </tr>
            `
        })
    }

    console.log("check data >>> ", data)
}

fetchUser();