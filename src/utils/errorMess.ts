export function errorMess(error: any) {
    const data = error.response.data;
    let text = '';
    for (const key in data) {
        if (typeof data[key] == 'string') {
            text += data[key] + ' '           
        } else {
            text += data[key][0] + ' '            
        }
    }
    return text
}