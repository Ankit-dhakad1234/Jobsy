export default function Example() {
    return (
        <footer className="border border-gray-300 bg-gray-50 px-6 md:px-16 lg:px-24 xl:px-32 pt-8 w-full text-gray-500 rounded-lg">
            <div className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-300/50 pb-6">
                <div className="md:max-w-96">
                    <h1 className="text-3xl font-bold text-gray-800">JobSy</h1>
                    <p className="mt-6 text-sm text-gray-600">
                        JobSy is your trusted job portal to connect talented people 
                        with the right opportunities. We make job hunting and hiring 
                        simple, fast, and reliable.
                    </p>
                </div>
                <div className="flex-1 flex items-start md:justify-end gap-20">
                    <div>
                        <h2 className="font-semibold mb-5 text-gray-800">Company</h2>
                        <ul className="text-sm space-y-2">
                            <li><a href="/">Home</a></li>
                            <li><a href="/about">About us</a></li>
                            <li><a href="/contact">Contact us</a></li>
                            <li><a href="/privacy">Privacy policy</a></li>
                        </ul>
                    </div>
                    <div>
                        <h2 className="font-semibold mb-5 text-gray-800">Get in touch</h2>
                        <div className="text-sm space-y-2">
                            <p>+91-9876543210</p>
                            <p>support@jobsy.com</p>
                        </div>
                    </div>
                </div>
            </div>
            <p className="pt-4 text-center text-xs md:text-sm pb-5 text-gray-600">
                Copyright {new Date().getFullYear()} © <span className="font-semibold">JobSy</span>. All Rights Reserved.
            </p>
        </footer>
    );
}
