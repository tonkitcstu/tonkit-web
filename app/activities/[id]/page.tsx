import Markdown from 'react-markdown'

export async function generateStaticParams() {
  const url = 'http://13.250.127.19:1337/api/activities'
  const activities = await fetch(url).then((res) => res.json());

  /* eslint-disable @typescript-eslint/no-explicit-any */
  return activities['data'].map((a: any) => ({
    id: a.id + "",
  }))
}


const Activity = async ({ params }: { params: { id: string } }) => {
  const url = 'http://13.250.127.19:1337/api/activities/' + params.id
  const res = await fetch(url).then((res) => res.json())
  if (res.error.status != 200) {
    throw new Error('Failed to fetch data')
  }

  const activity = res['data']['attributes']
  return (
    <div>
      <h1>{activity.name}</h1>
      <Markdown>{activity.content}</Markdown>
    </div>
  )
}

export default Activity;
