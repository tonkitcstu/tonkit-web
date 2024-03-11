const options: RequestInit = {
    method: "GET",
    headers: {
        "Content-Type": "application/json"
    },
    next: {
    // NOTE: edit revalidate time here, no need to use `cache` property anymore
    // false | 0 | number
    // `false` => `cache: Infinity`. Cache the resource indefinitely. The HTTP cache may evict older resources over time.
    // `number` => `cache: "force-cache"`. Cache the resource
    // `0` => `cache: "no-store"`.
    revalidate: 600, // seconds
    }
}

// FIXME: add this query options if needed query for pagination
// type QueryOptions = {
//     query: Variable;
// }

// type Variable = {
//     page?: number;
//     pageSize?: number;
// }

export const getActivities = async () => {
    try {
        const response = await fetch(`${process.env.API_ENDPOINT}/api/activities`, options)
        
        if(response.status !== 200 || !response.ok) 
            throw new Error(response.statusText)

        const data = await response.json()
        
        return data as CollaboratorsResponse    
    } catch (error) {
        console.error(error)
        return undefined
    }
}

export type CollaboratorsResponse = {
  data: Collaborators[];
  meta: Meta;
}

export type Meta = {
  pagination: Pagination;
}

export type Pagination = {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export type Collaborators = {
  id: number;
  attributes: Attributes;
}

export type Attributes = {
  name: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  locale: string;
}