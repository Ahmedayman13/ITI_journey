class Clock {
    #interValid
    static formatTime(hours,minutes,seconds){
        const pad = (n) => String(n).padStart(2, "0");
        return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
        
    }
    
    constructor(initialTime){
        const [hours,minutes,seconds]= initialTime.split(':')
        this.hours = hours
        this.minutes = minutes
        this.seconds = seconds 
    }
    #tick(){
        this.seconds++
        if(this.seconds===60){
            this.seconds=0
            this.minutes++
            if(this.minutes===60){
                this.minutes=0
                this.hours++
                if(this.hours===24){
                    this.hours=0
                }
            }
        }
    }
    start(){
        if (this.#interValid){
            return
        }
        this.#interValid= setInterval(()=>{
            this.#tick()
            console.log(this.getTime())
        }
        ,1000)
    }
    stop(){
        clearInterval(this.#interValid)
        this.#interValid=null
    }
    getTime(){
       return Clock.formatTime(this.hours,this.minutes,this.seconds)
    }
}

class AlarmClock extends Clock {
    #alramTime
    #interValid
    constructor(initialTime,alarmTime) {
        super(initialTime)
        this.#alramTime=alarmTime
        
    }
    #checkAlarm(){
       
         
        return this.#alramTime === this.getTime()
        
    }
    start (){
        
        super.start()
         this.#interValid = setInterval(()=>{
            if(this.#checkAlarm()){
              console.log("Alarm Wake Up !") 
              this.stop() 
            }
         }
            
            
         
         ,1000)
    }
    setNewAlarm(newAlarmTime){
        this.#alramTime=newAlarmTime
        
    }
    stop(){
        
            clearInterval(this.#interValid)
            super.stop()
        
    }
}


const alarm = new AlarmClock("10:25:25", "10:25:30");
alarm.start();
alarm.setNewAlarm("10:25:35")
console.log(Clock.formatTime(20,30,40))