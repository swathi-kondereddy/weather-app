
const request = require('request')
const openwaetherurl = {
   BASE_URL: "https://api.openweathermap.org/data/2.5/weather?q=",
    SECREATE_KEY :"7119a3a28f7cad978d75e00dcb4355aa"

}
const weatherapp = (address,callback)=>{
    const url =openwaetherurl.BASE_URL + 
    encodeURIComponent(address) +
    "&APPID=" +
    openwaetherurl.SECREATE_KEY;
console.log(url)
request({url,json:true},(err,data)=>{
    if(err){
        callback(true,"unable to fetch is failed so try agin" + err)
    }
    else{
        callback(false,data?.body)
    }
})
}
module.exports = weatherapp;