import { Timer } from "../types/timerTypes";

// Constantes para a conversao no timeToMs
const MS_IN_SECONDS = 1000;                          // 1 segundo = 1000 milissegundos
const MS_IN_MINUTE = 60 * MS_IN_SECONDS;             // 1 minutos = 60000 milissegundos
const MS_IN_HOURS = 60 * MS_IN_MINUTE;				 // 1 hora = 3600000 milissegundos


export function getRemaningTime(timer: Timer) {
	if (timer.state == "idle") {
		return timer.duration;
	}	

	if (timer.state == "running" && timer.endTimestamp !== undefined) {
		return timer.endTimestamp - Date.now()
	}

	else {
		return timer.remainingTime
	}
}

export function startTimer(timers: Timer[], id: string): Timer[] {
	return timers.map(timer => {
		if(timer.id !== id){
			return timer; // Nao faz nada com os timers que nao tem o id passado
		}

		return {...timer, state: "running", endTimestamp: timer.remainingTime + Date.now()}; // Devolve pro map o timer modificado
	});
}

export function pauseTimer(timers: Timer[], id: string): Timer[] {
	return timers.map(timer => {
		if(timer.id !== id){
			return timer; // Nao faz nada com os timers que nao tem o id passado
		}	

		return {...timer, state: "paused", endTimestamp: undefined, remainingTime: getRemaningTime(timer)}; // Devolve pro map o timer modificado
	});
}

export function resetTimer(timers: Timer[], id: string): Timer[] {
	return timers.map(timer => {
		if(timer.id !== id){
			return timer; // Nao faz nada com os timers que nao tem o id passado
		}	

		return {...timer, state: "idle", endTimestamp: undefined, remainingTime: timer.duration}; // Devolve pro map o timer modificado
	});
}

export function changeDuration(timers: Timer[], id: string, newDuration: number): Timer[] {
	return timers.map(timer => {
		if(timer.id !== id || timer.state === "finished" || timer.state === "running") {
			return timer; // Nao faz nada com os timers que nao tem o id passado
		}	

		return {...timer, duration: newDuration, remainingTime: newDuration}; // Devolve pro map o timer modificado
	});
}

export function createTimer(name: string, duration: number): Timer {
	const timer: Timer = {
		id: crypto.randomUUID(),
		name: name,
		duration: duration,
		remainingTime: duration,
		endTimestamp: undefined,
		state: "idle",
	}
	
	return(timer)
}

export function removeTimer(timers: Timer[], id: string): Timer[] {
	return timers.filter(timer =>  id !== timer.id);
}


/**
 * @brief Recebe um tempo em milissegundos e formata em uma string para como ele vai aparecer
 * @param time tempo em milisegundos que vai ser convertido
*/
export function formatTime(time: number) : string {
	const safeTime = Math.max(0, time); // Trata de possiveis valores negativos

	const totalSeconds = Math.floor(safeTime / 1000);

	const hours = Math.floor(totalSeconds / 3600)
	
	const minutes = Math.floor((totalSeconds % 3600) / 60)
	
	const seconds = Math.floor(totalSeconds % 60)
	
	const preencherZero = (valor: number) : string => String(valor).padStart(2 ,"0");

	return `${preencherZero(hours)}:${preencherZero(minutes)}:${preencherZero(seconds)}`;
}

/**
 * @brief Recebe um tempo em horas, minutos e segundos e converte para milissegundos
 * @param hours tempo em horas que vai ser convertedido
 * @param minutes tempo em minutos que vai ser convertido
 * @param seconds tempo em segundos que vai ser convertido
*/
export function timeToMs(hours: number, minutes: number, seconds: number) : number {
	return hours * MS_IN_HOURS + 
	minutes * MS_IN_MINUTE + 
	seconds * MS_IN_SECONDS;
}