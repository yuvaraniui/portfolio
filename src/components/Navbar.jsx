
import { FaGithub, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa"
const Navbar = () => {
    return (
        <nav className="flex items-center justify-between py-6 px-10 ">
            <div className="flex flex-shrink-0 items-center">
                <a href="/" aria-label="Home">
                    <h1 className='text-2xl font-bold p-2 px-4 bg-white text-black rounded-md'>Yuvarani</h1>
                </a>
            </div>
            <div>
                <div className="m-8 flex items-center justify-center gap-4 text-2xl ">
                    <a href="https://www.linkedin.com/in/yuvarani-v-a73a7528/"
                        target="_blank"
                        rel="noopener nopreferrer"
                        aria-label="LinkedIn"
                    >
                        <FaLinkedin />
                    </a>
                    <a href="https://github.com/yuvaraniui/"
                        target="_blank"
                        rel="noopener nopreferrer"
                        aria-label="Github"
                    >
                        <FaGithub />
                    </a>
                    <a href="https://www.instagram.com/yuvarani_viswanathan/"
                        target="_blank"
                        rel="noopener nopreferrer"
                        aria-label="Instagram"
                    >
                        <FaInstagram />
                    </a>
                    <a href="https://x.com/yuvauser"
                        target="_blank"
                        rel="noopener nopreferrer"
                        aria-label="Twitter"
                    >
                        <FaTwitter />
                    </a>
                </div>
            </div>
        </nav>
    )
}
export default Navbar;