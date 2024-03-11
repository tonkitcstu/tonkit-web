import clsx from 'clsx'

export default function Hero() {
	return (
		<section
			className={clsx(
				"flex flex-col p-6 px-8 justify-center items-center lg:py-36 "
			)}
		>
			<h1
				className={clsx(
					" text-[35px] lg:text-[90px] lg:max-w-lg",
					"text-carot-700 font-semibold leading-[120%]"
				)}
			>
				TONKIT
				<span className=" text-blue ml-5 lg:ml-10">LAB</span>
			</h1>
			<h2
				className={clsx(
					" text-black-600 text-[10px] tracking-[0.1em] lg:text-[20px]",
					" flex justify-center items-center lg:ml-12"
				)}
			>
				The internet of things, cloud, Networking and <br />
				knowledge using. Information technology lab
			</h2>
		</section>
	)
}
