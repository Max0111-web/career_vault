import axios from "axios";

const API =
axios.create({

baseURL:
"https://remoteok.com"

});

export async function getJobs(){

try{

const res =
await API.get(
"/api"
);

return res.data;

}

catch(error){

console.log(error);

return [];

}

}