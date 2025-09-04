console.log("exercise");
const btnElement = document.getElementById("myBtn");
const inputElement = document.getElementById("name");
btnElement?.addEventListener("click", () => {
    alert(inputElement.value);
});
const fetchUser = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    const data = await res.json(); // có 2 fetch data thường sẽ dùng cách này
    // const data: IUSer[] = await res.json();
    console.log("check data >>> ", data);
};
fetchUser();
export {};
