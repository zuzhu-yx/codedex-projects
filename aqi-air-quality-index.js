let AQI = 39;

if (AQI >= 0 && AQI <= 50 ){
    console.log("Good");
}

else if (AQI >= 51 && AQI <= 100){
    console.log("Moderate")
}

else if (AQI >= 101 && AQI <= 150){
    console.log("Unhealthy (Sensitive Groups)")
}

else if (AQI >= 151 && AQI <= 200){
    console.log("Unhealthy")
}

else if (AQI >= 201 && AQI <= 300){
    console.log("Very Unhealthy")
}

else {
    console.log("Hazardous")
}
