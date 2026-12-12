import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ProjectGalleryGrid } from "../components/ProjectGalleryGrid";
import { projects } from "../../data/projects";
import heroImage from "../../assets/company-hero.jpg";

export function ProjectsPage() {
  return (
    <div className="min-h-screen pt-20 pb-32 lg:pb-20">
      {/* Header Section */}
      <section className="relative isolate overflow-hidden py-16 md:py-20">
        <div className="absolute inset-0" aria-hidden="true">
          <img
            src={heroImage}
            alt=""
            className="h-full w-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#cfe2fa]/90 via-[#a9cdf5]/84 to-[#cfe2fa]/90" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 text-4xl font-bold text-[#1a3a6b] md:text-5xl"
          >
            ผลงานของเรา
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto max-w-5xl text-base leading-relaxed text-gray-600 sm:text-lg md:text-xl"
          >
            รวมตัวอย่างผลงานโครงการด้านระบบไฟฟ้าและระบบควบคุมที่เราได้ดำเนินการในภาคอุตสาหกรรม
          </motion.p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="bg-slate-50/80 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8 md:mb-12 text-gray-500 text-sm"
          >
            แสดงทั้งหมด {projects.length} โครงการ
          </motion.div>

          <ProjectGalleryGrid projects={projects} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#1a3a6b]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mx-auto mb-3 max-w-4xl text-3xl font-bold text-white md:text-4xl">
              พร้อมเริ่มโครงการระบบไฟฟ้ากับทีมงานมืออาชีพแล้วหรือยัง?
            </h2>

            <p className="text-xl text-white/90 mb-8">
              เรายินดีให้คำปรึกษา ออกแบบ และวางแผนงานระบบไฟฟ้า ให้เหมาะสมกับความต้องการของธุรกิจคุณอย่างครบวงจร
            </p>

            <Link
              to="/contact"
              className="inline-block rounded-md bg-[#dc2626] px-8 py-4 text-lg font-medium text-white transition-colors hover:bg-[#b91c1c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a3a6b]"
            >
              ติดต่อเรา
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
