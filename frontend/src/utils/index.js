import {surpriseMePrompts} from '../constants';

export function getRandomPrompt(prompt){
    const index = Math.floor(Math.random() * surpriseMePrompts.length);
    return surpriseMePrompts[index];
}