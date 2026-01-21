import { signInWithEmailAndPassword } from "firebase/auth";

const login = async () => {
    try {
        const userCredential =
            await signInWithEmailAndPassword(
                auth,
                "test@gmail.com",
                "123456"
            );

        const token = await userCredential.user.getIdToken();
        console.log("JWT Token:", token);
    } catch (err) {
        console.error(err.message);
    }
};
