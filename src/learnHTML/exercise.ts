export { }; // lệnh này làm cho code trong file này là không global mà chỉ có hiệu lực trong file này

console.log("exercise");

const btnElement = document.getElementById("myBtn");
const inputElement = document.getElementById("name") as HTMLInputElement;

btnElement?.addEventListener("click", () => {
    alert(inputElement.value);
})

interface IUSer {
    id: number;
    userId: number;
    title: string;
    completed: boolean
}
const fetchUser = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    const data = await res.json() as IUSer[]; // có 2 fetch data thường sẽ dùng cách này
    // const data: IUSer[] = await res.json();
    console.log("check data >>> ", data)
}

fetchUser();