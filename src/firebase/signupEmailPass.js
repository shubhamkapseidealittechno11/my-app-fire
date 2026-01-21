import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";

const signup = async () => {
    try {
        const userCredential =
            await createUserWithEmailAndPassword(
                auth,
                "test@gmail.com",
                "123456"
            );

        console.log("User Created:", userCredential.user);
    } catch (err) {
        console.error(err.message);
    }
};
