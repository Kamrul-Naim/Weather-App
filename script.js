 const getWeather=async(e)=>{
    e.preventDefault();

    let apiKey="bbc3891c938788ad18e1e9f90a225361";
    let city=document.querySelector("#city").value;

    if(!city){
        alert("Please enter a city name");
    }

    let url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

    try{

        let response=await fetch(url);
        let data=await response.json();

        console.log(data);

        if(data.cod==200){
            document.querySelector("#weather").innerHTML=`
            
            <h2>City Name : ${data.name}(${data.sys.country})</h2>
            <p>Temperature: <b>${data.main.temp}°K</b></p>
            <p>Weather: <b>${data.weather[0].description}</b></p>
            <p>Humidity: <b>${data.main.humidity}</b></p>
            `
        }
        else{
            document.querySelector("#weather").innerHTML=`
            
            <p>${data.message}</p>
            
            `
        }

    } catch(error){

        console.log(error);
    }
}