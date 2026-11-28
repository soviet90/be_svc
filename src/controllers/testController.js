

export const test = async (name, email) => {
    try{
        return { message: `Received data: Name - ${name}, Email - ${email}` };
    }catch(err){
        console.error(err);
    }
}