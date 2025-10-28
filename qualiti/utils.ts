import { v4 as uuidv4 } from 'uuid'


export function generateUniqueString(): string {
    return `${Date.now().toString()}-${uuidv4().slice(0, 4)}`
}

export function generateUniqueEmail() {
    // generate a unique Id using the current timestamp and a random string
    const uniqueId = generateUniqueString();
    const email = `d.kidman94+${uniqueId}@gmail.com`;
    return email;
}

export function generateLetterString(length: number = 8): string {
    const letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
    let result = ''
    for (let i = 0; i < length; i++) {
        result += letters.charAt(Math.floor(Math.random() * letters.length))
    }
    return result
}

export function generateNumberString(length: number = 8): string {
    const numbers = '0123456789'
    let result = ''
    for (let i = 0; i < length; i++) {
        result += numbers.charAt(Math.floor(Math.random() * numbers.length))
    }
    return result
}
