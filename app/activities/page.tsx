import { Suspense } from "react"
import Loading from "./loading"

async function getActivities() {
  const url = process.env.HOST + '/api/activities'
  const res = await fetch(url)

  if (!res.ok) {
    throw new Error('Failed to fetch data')
  }

  return res.json()
}

const Activity = async () => {
  const res = await getActivities()
  const activities = res['data']

  // TODO define activity object
  const activitieComponents = activities.map((a) =>
    <li key={a.id}>{a.attributes.name}</li>
  )

  return (
    <div>
      <Suspense fallback={<Loading />}>
        {activitieComponents}
      </Suspense>
    </div>
  );
}

export default Activity;
