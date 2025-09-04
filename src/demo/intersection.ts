// intersection type : gộp nhiều kiểu type lại với  nhau 
type TUsername = string | number; // union type

type TStudents = {
    id: number,
    name: string
}

type TCoder = {
    address: string,
    language: string
}
// intersection type gộp TStudents vs TCoder

type TProgramming = TStudents & TCoder;

const peter: TProgramming = {
    id: 1,
    name: "Peter",
    address: "HCM",
    language: " typescript"
}