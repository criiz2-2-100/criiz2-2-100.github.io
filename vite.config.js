import { resolve } from 'node:path'
import { defineConfig } from 'vite'

const root = import.meta.dirname

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        services: resolve(root, 'services.html'),
        work: resolve(root, 'work.html'),
        about: resolve(root, 'about.html'),
        contact: resolve(root, 'contact.html'),
        inbox: resolve(root, 'inbox.html'),
        blog: resolve(root, 'blog.html'),
        demo: resolve(root, 'demo.html'),
        demos: resolve(root, 'demos.html'),
        gtrtone: resolve(root, 'gtrtone.html'),
        rallyupbots: resolve(root, 'rally-up-bots.html'),
        rallydemo: resolve(root, 'rally-demo.html'),
        vivi: resolve(root, 'vivi.html'),
        mic: resolve(root, 'mic.html'),
        kindeaudit: resolve(root, 'kinde-audit.html'),
        quotedesk: resolve(root, 'quotedesk.html'),
        bloomstone: resolve(root, 'bloomstone.html'),
        legalintake: resolve(root, 'legal-intake.html'),
        malwarescanner: resolve(root, 'malware-scanner.html'),
        studiocam: resolve(root, 'studio-cam.html'),
        machinemusician: resolve(root, 'machine-musician.html'),
        cue: resolve(root, 'cue.html'),
        clubdesk: resolve(root, 'club-desk.html'),
        threedpl: resolve(root, '3pl-client-portal.html'),
        sellerportal: resolve(root, 'seller-portal.html'),
        clientdocumentportal: resolve(root, 'client-document-portal.html'),
        sonicchroma: resolve(root, 'sonic-chroma.html'),
        audioanalysis: resolve(root, 'audio-analysis.html'),
      },
    },
  },
})
