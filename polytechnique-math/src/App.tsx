import { HashRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import ModulePage from './pages/ModulePage'
import NotFound from './pages/NotFound'
import Plan from './pages/Plan'
import ProblemLab from './pages/ProblemLab'
import ProblemPage from './pages/ProblemPage'
import Roadmap from './pages/Roadmap'
import StagePage from './pages/StagePage'
import Strategies from './pages/Strategies'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="roadmap" element={<Roadmap />} />
          <Route path="stage/:stageId" element={<StagePage />} />
          <Route path="module/:moduleId" element={<ModulePage />} />
          <Route path="problems" element={<ProblemLab />} />
          <Route path="problems/:problemId" element={<ProblemPage />} />
          <Route path="strategies" element={<Strategies />} />
          <Route path="plan" element={<Plan />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
