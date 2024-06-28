import { Suspense } from "react"
import Loading from "./loading"
import PreviewCard from "@/components/PreviewCard"

async function getActivities() {
  const url = process.env.HOST + '/api/activities?populate=*'
  const res = await fetch(url)

  if (!res.ok) {
    throw new Error('Failed to fetch data')
  }

  return res.json()
}

const Activity = async () => {
  const res = await getActivities()
  const activities = res['data']

  const activitieComponents  = []
  for (let i = 0; i < activities.length; i++ ) {
    const id = activities[i].id
    const name = activities[i].attributes.name
    const shortDescription = activities[i].attributes.shortDescription
    const imageSrc = process.env.HOST + activities[i].attributes.coverImage.data.attributes.url
    const updatedDateString = toUpdateDateString(activities[i].attributes.updatedAt)

    activitieComponents.push(activityComponent(id, name, shortDescription, imageSrc, updatedDateString))
  }

  return (
    <div>
      <Suspense fallback={<Loading />}>
      <div className="">
           {activitieComponents}
      </div>
      </Suspense>
    </div>
  );
}

function activityComponent(id:string, name: string, shortDescription: string, imageSrc: string, updatedDate: string ) {
  return (
    <li className="grid grid-cols-4" key={id}>
    <PreviewCard Name={name} ShortDescription={shortDescription} ImageSrc={imageSrc} UpdatedDate={updatedDate}></PreviewCard>
    </li>
  )
}

// TODO
// Need unit test and make this as utility function
function toUpdateDateString(updatedAt: string) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const date = new Date(updatedAt)

  const day = String(date.getDate()).padStart(2, '0')
  const month = months[date.getMonth()]
  const year = date.getFullYear();

  return  `${day} ${month} ${year}`
}

export default Activity;
