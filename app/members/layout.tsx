export default function MemberLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='flex justify-center'>
      <div className='flex flex-col gap-3 w-full max-w-[70rem]'>{children}</div>
    </div>
  );
}

// <div className='flex gap-3'>
//   <button className=''>Projects</button>
//   <button>Publication</button>
// </div>
// <div>
//   {projectPreviewCards.length > 0 ? (
//     <>
//       <ul className='grid gap-3 md:gap-4 mb-20'>{projectPreviewCards}</ul>
//     </>
//   ) : (
//     <></>
//   )}
// </div>
