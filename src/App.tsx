import './App.css'
import { QueryClient } from '@tanstack/react-query'
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client'
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister'
import FilteredTodosWithEffect from './components/FilteredTodosWithEffect'
import FilteredTodosWithoutEffect from './components/FilteredTodosWithoutEffect'
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react'
import FilteredTodosWithMemo from './components/FilteredTodosWithMemo'
import CalculateUsingNewState from './components/CalculateUsingNewState'
import { Toaster } from 'react-hot-toast'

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
      <TabGroup>
      <TabList>
        {/* <Tab>Full Name Calculator</Tab> */}
        <Tab>With UseEffect</Tab>
        <Tab>Without UseEffect</Tab>
        <Tab>With Memoization</Tab>
      </TabList>
      <TabPanels>
        {/* <TabPanel><CalculateUsingNewState/></TabPanel> */}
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
