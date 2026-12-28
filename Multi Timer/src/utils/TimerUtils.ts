import { Timer } from "../types/timerTypes";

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
