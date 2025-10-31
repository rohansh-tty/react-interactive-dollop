import { useState } from 'react'
import './App.css'
import { QueryClient } from '@tanstack/react-query'
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client'
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import {Posts, Post} from './components/Post'
const queryClient = new QueryClient({
  defaultOptions: {
    queries:{
            gcTime: 1000 * 60 * 60 * 24, // 24 hours
    }
  }
})

const persister = createAsyncStoragePersister({
  storage: window.localStorage,
})


function App() {
  const [postId, setPostId] = useState(-1)

  return (
    <>
     <PersistQueryClientProvider client={queryClient} persistOptions={{persister}}>
 <p>
        As you visit the posts below, you will notice them in a loading state
        the first time you load them. However, after you return to this list and
        click on any posts you have already visited again, you will see them
        load instantly and background refresh right before your eyes!{' '}
        <strong>
          (You may need to throttle your network speed to simulate longer
          loading sequences)
        </strong>
      </p>
      {postId > -1 ? (
        <Post postId={postId} setPostId={setPostId} />
      ) : (
        <Posts setPostId={setPostId} />
      )}
      <ReactQueryDevtools initialIsOpen />
     </PersistQueryClientProvider>
    </>
  )
}

export default App
