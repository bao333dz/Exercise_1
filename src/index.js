import { ERROR_MESSAGES } from "./assets/error-messages";

export function sayHello(name) {
    if(typeof name !== "string"){
        throw new Error(ERROR_MESSAGES.stringError);
    }
    return `Hello ${name.toUpperCase()}`;
}

// try {
//     console.log(sayHello(true));
// } catch (error) {
//     console.table({error: error.message, devMessage: "something happen with your innput"})
// }