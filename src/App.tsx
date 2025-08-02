import { Route, Routes } from "react-router-dom";
import "@fontsource/poppins/700.css"; // Жирный стиль (700)
import Home from "./_root/pages/Home";
import RootLayout from "./_root/RootLayout";
import { I18nextProvider } from "react-i18next";
import i18next from "i18next";
import Backend from "./_root/pages/Home/components/Courses/Backend";
import Frontend from "./_root/pages/Home/components/Courses/Frontend";
import CourseRegistration from "./_root/pages/Home/components/BackCours";
import MotionDesign from "./_root/pages/Home/components/Courses/MotionDesign";
import GraphicDesign from "./_root/pages/Home/components/Courses/GraphicDesign";
import Blender from "./_root/pages/Home/components/Courses/3DBlender";
import CyberSecurity from "./_root/pages/Home/components/Courses/CyberSecurity";
import DesignTeacher from "./_root/pages/Home/components/Teachers/DesignTeacher";
import Comments from "./_root/pages/Home/components/Comments";



function App() {
  window.scrollTo(0, 0);

  return (
    <Routes>
      {/* Nmadr */}
      <Route element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="backend" element={<Backend />} />
        <Route path="frontend" element={<Frontend />} />
        <Route path="*" element={<h1>404</h1>} />
        <Route path="/Cour" element={<CourseRegistration />} />
        <Route path="/motion-design" element={<MotionDesign />} />
        <Route path="/graphic-design" element={<GraphicDesign />} />
        <Route path="/3d-modeling" element={<Blender />} />
        <Route path="/cyber-security" element={<CyberSecurity />} />
        
        <Route path="/DesignerTech" element={<DesignTeacher />} />
        
      </Route>

    </Routes>

  );
}

export default App;
