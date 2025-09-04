export { }; // lệnh này làm cho code trong file này là không global mà chỉ có hiệu lực trong file này

console.log("exercise");

const btnElement = document.getElementById("myBtn");
const inputElement = document.getElementById("name") as HTMLInputElement;

btnElement?.addEventListener("click", () => {
    alert(inputElement.value);
})
