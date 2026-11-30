export function getRandomNumber(
    min:number , max:number
){

 return Math.floor(Math.random()*(max-min+1))+min
}
/**
 * Math.random() ---> generate a random number  // 0.1234
 * math.random() ---> generates the random decimal number greater than
 *                     or equal to 0 and less than 1
 * 
 * math.floor() --> round the number to the nearest integer  0.89 --> 1
 * 
 */

export function getRandomstring(length : number){

return Math.random().toString(36).substring(2,2+length);

/**
 * tostring()-->  convert the number into the base-36 string using digits and letters 
 * substring(startindexing , endindex) --> extract the sporting of the string .
 */

}

export function getCuurentdate(){

    return new Date().toISOString().split("T")[0]

    /**
     * new Date ()--> it will reprent the current moment
     * example --november 24 , 2026, 8.30 PM
     * 
     * toISOString() --> convert the date into a standaerdized UTC (coordinated universal time) data time string
     * 
     */
}


//? timestamp --> is a number that represenet a specific point in time 
//? usaully represent the number of miliseconds since 1 jan 1970 at 12.00 UTC

export function getTimestamp(){
    return Date.now()
} ;


export function getDate(
    day :number
){
    let date =new Date();
    date.setDate(date.getDate()+day) //november 24 --->29
    return date.toISOString().split("T")[0];

    /**
     * getdate()--> return the day of the month 
     * example --> Nov 24 --> 24
     * 
     * 
     * setDate --> update the day of the month
     * 
     * 
     */

}