import { useId } from 'react'
import { Box, Chip, Typography } from '@mui/material'
import CodeBlock from '../components/CodeBlock'
import PageHeader from '../components/PageHeader'
import SectionHeading from '../components/SectionHeading'
import { Token } from '../components/Syntax'
import ContactCta from '../features/home/ContactCta'
import EducationSection from '../features/about/EducationSection'
import FirstGlobalSection from '../features/about/FirstGlobalSection'
import { facts, interests, process, skillGroups } from '../features/about/aboutData'
import { useIsCodeView } from '../hooks/useIsCodeView'
import { usePageTitle } from '../hooks/usePageTitle'
import { syntax } from '../styles/syntax'
import { fonts } from '../styles/theme'

function AboutPage() {
  usePageTitle('About')
  const isCode = useIsCodeView()
  const skillsId = useId()
  const processId = useId()
  const interestsId = useId()

  const label = {
    fontFamily: isCode ? fonts.mono : fonts.serif,
    fontStyle: isCode ? 'normal' : 'italic',
    fontSize: isCode ? 13 : 17,
    color: isCode ? syntax.comment : 'text.secondary',
  }
  const card = {
    p: 3,
    bgcolor: 'background.paper',
    border: isCode ? 1 : 0,
    borderColor: 'divider',
    borderRadius: isCode ? 1 : 0,
  }

  return (
    <>
      <PageHeader
        eyebrow="About me"
        codeEyebrow="// src/pages/AboutPage.tsx"
        title={
          <>
            Hi, I’m{' '}
            <Box component="em" sx={{ fontWeight: 500, color: 'primary.main' }}>
              Anthea.
            </Box>
          </>
        }
        codeTitle={
          <>
            <Token kind="keyword">$</Token> whoami
          </>
        }
      />

      {/* Intro and quick facts */}
      <Box sx={{ display: 'grid', gap: 6, gridTemplateColumns: { md: '3fr 2fr' }, alignItems: 'start', mb: 12 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, maxWidth: 680 }}>
          <Typography sx={{ fontSize: 20, lineHeight: 1.7 }}>
            I’m a junior software developer in Malta, and I study Creative Computing at MCAST alongside my job. I focus on front-end development and build
            accessible, well-tested web applications with React and TypeScript, and I care as much about how
            an interface looks and feels as about how it works.
          </Typography>
          <Typography sx={{ fontSize: 18, lineHeight: 1.7 }} color="text.secondary">
            My background mixes code and design. I have built web and mobile apps, designed user experiences
            in Figma, modelled scenes in Blender and, as Lead Programmer for Team Malta, programmed robots
            for two international FIRST Global competitions. That mix helps me work well with designers and
            developers alike.
          </Typography>
        </Box>

        {isCode ? (
          <CodeBlock>
            <Token kind="comment">{'// profile.ts'}</Token>
            {'\n'}
            <Token kind="keyword">const</Token> me = {'{\n'}
            {facts.map((fact) => (
              <span key={fact.key}>
                {'  '}
                <Token kind="attr">{fact.key}</Token>: <Token kind="string">{`'${fact.value}'`}</Token>,{'\n'}
              </span>
            ))}
            {'}'}
          </CodeBlock>
        ) : (
          <Box
            component="dl"
            sx={{ ...card, m: 0, display: 'grid', gap: 2.5 }}
          >
            {facts.map((fact) => (
              <div key={fact.key}>
                <Typography component="dt" sx={label}>
                  {fact.label}
                </Typography>
                <Typography component="dd" sx={{ m: 0, fontSize: 18 }}>
                  {fact.value}
                </Typography>
              </div>
            ))}
          </Box>
        )}
      </Box>

      {/* Skills */}
      <Box component="section" aria-labelledby={skillsId} sx={{ mb: 12 }}>
        <SectionHeading id={skillsId} title="Skills and tools" codeTitle="const skills = {…}" />
        <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))' }}>
          {skillGroups.map((group) => (
            <Box key={group.key} sx={card}>
              <Typography component="h3" sx={{ ...label, mb: 2 }}>
                {isCode ? `${group.key}:` : group.title}
              </Typography>
              <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {group.skills.map((skill) => (
                  <li key={skill}>
                    <Chip label={skill} variant="outlined" sx={{ fontFamily: isCode ? fonts.mono : fonts.sans }} />
                  </li>
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      <FirstGlobalSection />

      <EducationSection />

      {/* Process */}
      <Box component="section" aria-labelledby={processId} sx={{ mb: 12 }}>
        <SectionHeading id={processId} title="How I work" codeTitle="workflow.steps" />
        <Box
          component="ol"
          sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 3, gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))' }}
        >
          {process.map((step, index) => (
            <Box component="li" key={step.title} sx={card}>
              <Typography aria-hidden="true" sx={{ ...label, color: 'primary.main', mb: 1 }}>
                {isCode ? `step[${index}]` : `0${index + 1}`}
              </Typography>
              <Typography component="h3" sx={{ fontFamily: isCode ? fonts.mono : fonts.serif, fontSize: isCode ? 18 : 24, mb: 1 }}>
                {step.title}
              </Typography>
              <Typography sx={{ fontSize: 16, lineHeight: 1.6 }} color="text.secondary">
                {step.text}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Interests */}
      <Box component="section" aria-labelledby={interestsId} sx={{ mb: 6 }}>
        <SectionHeading id={interestsId} title="Outside of code" codeTitle="const offline = […]" />
        <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))' }}>
          {interests.map((interest) => (
            <Box key={interest.title}>
              <Typography component="h3" sx={{ fontFamily: isCode ? fonts.mono : fonts.serif, fontSize: isCode ? 18 : 24, mb: 1 }}>
                {isCode ? interest.title.toLowerCase() : interest.title}
              </Typography>
              <Typography sx={{ fontSize: 16, lineHeight: 1.6 }} color="text.secondary">
                {interest.text}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      <ContactCta />
    </>
  )
}

export default AboutPage
