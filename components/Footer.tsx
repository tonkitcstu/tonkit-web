const Footer = () => {
	return (
		<footer className='bg-[#2F3B97] h-[350px] text-white'>
			<div className='pt-[90px] container '>
				<div className='grid md:grid-cols-3 gap-16'>
					<div className='space-y-4'>
						<h2 className='text-xl font-bold'>TONKIT LAB</h2>
						<p className='leading-[1.8]'>
							LC 109 TONKIT ROOM อาคารบรรยายเรียนรวม 2 (บร.2) Lecture Classroom
							2 (LC.2) มหาวิทยาลัยธรรมศาสตร์ ศูนย์รังสิต คลองหลวงปทุมธานี 12120
							ประเทศไทย
						</p>
					</div>

					{/* <div className='space-y-4'>
						<h2 className='text-xl font-bold'>text</h2>

						<ul className='space-y-2'>
							<li>text</li>
							<li>text</li>
							<li>text</li>
							<li>text</li>
						</ul>
					</div> */}

					{/* <div>
						<div className='flex gap-8 text-accent text-2xl pt-16'>
							Facebook Twitter Pinterest Linkedin
						</div>
					</div> */}
				</div>

				{/* <div className='w-fit mx-auto pt-16 pb-8 text-[14px] sm:text-[16px]'>
					&copy; Copyright 2023 All rights reserved
				</div> */}
			</div>
		</footer>
	)
}

export default Footer
