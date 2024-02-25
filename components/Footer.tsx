
const Footer = () => {
  return (
    <footer className='bg-blue h-[350px] text-black-100'>
      <div className='pt-[90px] pl-[90px]'>
        <div className='grid md:grid-cols-3 gap-16'>
          <div className='space-y-1'>
            <h2 className='text-xl font-bold'>TONKIT LAB</h2>
            <h2 className='text-md font-bold'>Lecture Classroom 2 (LC.2)</h2>
            <h2 className='text-md font-bold'>Thammasat University Rangsit Campus</h2>
            <h2 className='text-md font-bold'>Khlongluang, Pathumthani 12120, Thailand</h2>

          </div>
          <div className='space-y-1'>
            <h2 className='text-xl font-bold'>ต้นคิดแลป</h2>
            <h2 className='text-md font-bold'>อาคารบรรยายเรียนรวม 2 (บร.2) </h2>
            <h2 className='text-md font-bold'>มหาวิทยาลัยธรรมศาสตร์ ศูนย์รังสิต</h2>
            <h2 className='text-md font-bold'>คลองหลวงปทุมธานี 12120 ประเทศไทย </h2>
          </div>

        </div>
      </div>
    </footer>
  )
}

export default Footer;
