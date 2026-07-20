import Title from "./Title"

const NewsLetter = () => {

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic for newsletter subscription
  };

  return (
    <div className="px-6 md:px-16 lg:px-24 py-20 md:py-32 bg-white dark:bg-slate-950 transition-all duration-300">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            <Title
                title="Join Our Newsletter"
                subTitle="Subscribe to receive exclusive offers, travel inspiration, and the latest updates directly in your inbox."
            />

            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md mt-10 flex flex-col sm:flex-row items-center gap-4 bg-gray-50 dark:bg-slate-900 p-2 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-xl focus-within:ring-2 focus-within:ring-primary/20 transition-all"
            >
                <input
                    type="email"
                    placeholder="Enter your email address"
                    className="flex-1 w-full bg-transparent px-4 py-3 outline-none text-gray-800 dark:text-gray-200"
                    required
                />
                <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-blue-600 active:scale-95 transition-all shadow-lg hover:shadow-primary/30 cursor-pointer"
                >
                    Subscribe
                </button>
            </form>

            <p className="mt-6 text-[10px] text-gray-400 uppercase font-bold tracking-widest opacity-60">
                No spam, only the best travel deals.
            </p>
        </div>
    </div>
  )
}

export default NewsLetter
