import './App.css'
import { QueryClient } from '@tanstack/react-query'
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client'
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister'
import FilteredTodosWithEffect from './components/FilteredTodosWithEffect'
import FilteredTodosWithoutEffect from './components/FilteredTodosWithoutEffect'
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react'
import FilteredTodosWithMemo from './components/FilteredTodosWithMemo'
import { Toaster } from 'react-hot-toast'
import ReadThis from './components/ReadThis'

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
  return (
    <>
      <Toaster />
     <PersistQueryClientProvider client={queryClient} persistOptions={{persister}}>
      {/* <FilteredTodosWithEffect/> */}
      <TabGroup as="div" className="w-full max-w-md px-2 py-16 sm:px-0">
      <TabList className="flex space-x-1 rounded-xl bg-blue-900/20 p-1">
        <Tab>Read This</Tab>
        <Tab>With UseEffect</Tab>
        <Tab>Without UseEffect</Tab>
        <Tab>With Memoization</Tab>
      </TabList>
      <TabPanels>
        <TabPanel><ReadThis/></TabPanel>
        <TabPanel><FilteredTodosWithEffect/></TabPanel>
        <TabPanel><FilteredTodosWithoutEffect/></TabPanel>
        <TabPanel><FilteredTodosWithMemo/></TabPanel>
      </TabPanels>
    </TabGroup>
     </PersistQueryClientProvider>
    </>
  )
}

export default App
