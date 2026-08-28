import { Image } from 'expo-image';
import { Linking, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

// ─── Data ────────────────────────────────────────────────────────────────────

const SKILLS: { category: string; items: string[] }[] = [
  {
    category: 'Backend & Systems',
    items: ['FastAPI (Python)', 'Spring Boot 4 (Java 21)', 'Next.js API', 'RESTful API Design', 'Virtual Threads', 'Server-Sent Events (SSE)'],
  },
  {
    category: 'AI & Computer Vision',
    items: ['ONNX Runtime', 'EfficientNet-B3', 'PyTorch & Grad-CAM', 'Hailo-8 / Edge AI', 'Computer Vision Pipeline', 'Model Quantization & Export'],
  },
  {
    category: 'Frontend & Mobile',
    items: ['React 19 & Vite', 'Next.js 16', 'TypeScript', 'Flutter (Dart 3)', 'Tailwind CSS v4', 'Leaflet GIS & Heatmaps'],
  },
  {
    category: 'Databases & Caching',
    items: ['PostgreSQL & PostGIS', 'Supabase', 'Redis (Pub/Sub & SSE)', 'Caffeine L1 Cache', 'SQLAlchemy 2.0 (Async)', 'Flyway & Alembic'],
  },
  {
    category: 'DevOps & Cloud',
    items: ['Docker & Docker Compose', 'Dokploy Cloud', 'Cloudflare Tunnels', 'Oracle Cloud (Ampere A1)', 'CI/CD & Webhook Gateways', 'Sentry Observability'],
  },
  {
    category: 'Languages & Core',
    items: ['Python 3.12/3.13', 'Java 21', 'TypeScript / JavaScript', 'Dart', 'SQL', 'C# (.NET)'],
  },
];

const EXPERIENCE: {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
}[] = [
    {
      role: 'Full Stack Developer',
      company: 'TMT Insurance',
      period: 'Apr 2025 – Aug 2025',
      location: 'Remote',
      bullets: [
        'Built and maintained insurance web features, user forms, and high-converting landing pages.',
        'Developed interactive frontend components using React and WordPress custom hooks.',
        'Implemented backend API logic and transactional emails using PHP and REST patterns.',
        'Streamlined deployment workflows with custom page builder integrations.',
      ],
    },
    {
      role: 'Full Stack Developer',
      company: 'Freelance / Contract',
      period: 'Feb 2025 – Aug 2025',
      location: 'Remote',
      bullets: [
        'Architected a full-stack real estate CRM handling live multi-source property lead streams.',
        'Built a modern frontend with Next.js and an async FastAPI backend.',
        'Integrated Follow Up Boss CRM with Zillow and Redfin platforms.',
        'Automated webhook sync and lead enrichment pipelines, reducing manual entry by 80%.',
      ],
    },
    {
      role: 'Independent Software Developer',
      company: 'Self-Employed',
      period: 'May 2024 – Dec 2024',
      location: 'Philippines',
      bullets: [
        'Built full-lifecycle commercial desktop and web apps with MariaDB / SQL Server schemas.',
        'Developed high-throughput POS solutions with inventory tracking and receipt generation.',
        'Trained ML predictive tools for epidemiological forecasting using environmental datasets.',
      ],
    },
  ];

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionLabel({ label }: { label: string }) {
  const theme = useTheme();
  return (
    <View style={styles.sectionLabelRow}>
      <ThemedText type="smallBold" themeColor="textSecondary" style={styles.sectionLabel}>
        {label.toUpperCase()}
      </ThemedText>
      <View style={[styles.sectionDivider, { backgroundColor: theme.backgroundElement }]} />
    </View>
  );
}

function SkillChip({ label }: { label: string }) {
  return (
    <ThemedView type="backgroundElement" style={styles.chip}>
      <ThemedText type="small" style={styles.chipText}>{label}</ThemedText>
    </ThemedView>
  );
}

function ExperienceCard({
  role,
  company,
  period,
  location,
  bullets,
}: (typeof EXPERIENCE)[0]) {
  return (
    <ThemedView type="backgroundElement" style={styles.expCard}>
      <View style={styles.expHeader}>
        <ThemedText type="smallBold">{role}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">{period}</ThemedText>
      </View>
      <View style={styles.expMeta}>
        <ThemedText type="small" themeColor="textSecondary">{company}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary"> · {location}</ThemedText>
      </View>
      <View style={styles.bulletList}>
        {bullets.map((b, i) => (
          <View key={i} style={styles.bulletRow}>
            <ThemedText type="small" themeColor="textSecondary" style={styles.bulletDot}>•</ThemedText>
            <ThemedText type="small" themeColor="textSecondary" style={styles.bulletText}>{b}</ThemedText>
          </View>
        ))}
      </View>
    </ThemedView>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────

export default function HomeScreen() {
  return (
    <ThemedView style={styles.root}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          {/* Hero */}
          <View style={styles.hero}>
            <View style={styles.avatarWrapper}>
              <Image
                source={require('@/assets/images/avatar.png')}
                style={styles.avatar}
                contentFit="cover"
                transition={300}
              />
            </View>
            <ThemedText type="title" style={styles.name}>Lance Sebastian Limbaro</ThemedText>
            <ThemedText type="subtitle" themeColor="textSecondary" style={styles.role}>
              Full Stack & Systems Developer
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary" style={styles.availability}>
              📍 Davao, Philippines · Remote-ready
            </ThemedText>
            <View style={styles.contactRow}>
              <ThemedView type="backgroundElement" style={styles.contactBtn}>
                <ThemedText
                  type="small"
                  onPress={() => Linking.openURL('https://github.com/recurzes')}
                >
                  GitHub
                </ThemedText>
              </ThemedView>
              <ThemedView type="backgroundElement" style={styles.contactBtn}>
                <ThemedText
                  type="small"
                  onPress={() => Linking.openURL('https://www.linkedin.com/in/lance-sebastian-limbaro-b88b56187/')}
                >
                  LinkedIn
                </ThemedText>
              </ThemedView>
              <ThemedView type="backgroundElement" style={styles.contactBtn}>
                <ThemedText
                  type="small"
                  onPress={() => Linking.openURL('mailto:donlancelotknight123@gmail.com')}
                >
                  Email
                </ThemedText>
              </ThemedView>
            </View>
          </View>

          {/* About */}
          <SectionLabel label="About" />
          <View style={styles.section}>
            <ThemedText type="default">
              I am a results-driven developer focused on architecting practical, resilient software solutions that solve real business and operational challenges. My experience spans full-stack web platforms, edge AI deployments, distributed event systems, and automated payment pipelines.
            </ThemedText>
            <ThemedText type="default" style={styles.paraGap}>
              Whether it's building sub-100ms ONNX inference microservices for medical screening, streaming live attendance telemetry using Redis Pub/Sub and Server-Sent Events, or orchestrating PostGIS spatial databases for city-wide road telemetry, I prioritize system performance, maintainability, and clean architecture.
            </ThemedText>
            <ThemedText type="default" style={styles.paraGap}>
              I take end-to-end ownership of projects — from initial domain modeling and API contracts to containerization, cloud deployment, and intuitive frontend user experiences.
            </ThemedText>
          </View>

          {/* Skills */}
          <SectionLabel label="Skills" />
          <View style={styles.section}>
            {SKILLS.map((group) => (
              <View key={group.category} style={styles.skillGroup}>
                <ThemedText type="smallBold" style={styles.skillCategory}>{group.category}</ThemedText>
                <View style={styles.chipRow}>
                  {group.items.map((item) => (
                    <SkillChip key={item} label={item} />
                  ))}
                </View>
              </View>
            ))}
          </View>

          {/* Experience */}
          <SectionLabel label="Experience" />
          <View style={[styles.section, styles.expList]}>
            {EXPERIENCE.map((exp) => (
              <ExperienceCard key={`${exp.company}-${exp.period}`} {...exp} />
            ))}
          </View>

          <View style={{ height: BottomTabInset + Spacing.four }} />
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const AVATAR_SIZE = 104;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
  },
  safeArea: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
  },
  scroll: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.four,
  },

  // Hero
  hero: {
    alignItems: 'center',
    paddingBottom: Spacing.five,
    gap: Spacing.two,
  },
  avatarWrapper: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    overflow: 'hidden',
    marginBottom: Spacing.two,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  name: {
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 38,
    textAlign: 'center',
  },
  role: {
    fontSize: 18,
    lineHeight: 26,
    textAlign: 'center',
  },
  availability: {
    textAlign: 'center',
  },
  contactRow: {
    flexDirection: 'row',
    gap: Spacing.two,
    marginTop: Spacing.two,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  contactBtn: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
    borderRadius: Spacing.three,
  },

  // Section label
  sectionLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    marginBottom: Spacing.three,
  },
  sectionLabel: {
    letterSpacing: 0.8,
  },
  sectionDivider: {
    flex: 1,
    height: 1,
  },

  // Content
  section: {
    marginBottom: Spacing.five,
  },
  paraGap: {
    marginTop: Spacing.three,
  },

  // Skills
  skillGroup: {
    marginBottom: Spacing.three,
  },
  skillCategory: {
    marginBottom: Spacing.two,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.one,
  },
  chip: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
    borderRadius: Spacing.two,
  },
  chipText: {
    fontSize: 13,
  },

  // Experience
  expList: {
    gap: Spacing.three,
  },
  expCard: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  expHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: Spacing.two,
    flexWrap: 'wrap',
  },
  expMeta: {
    flexDirection: 'row',
  },
  bulletList: {
    gap: Spacing.one,
    marginTop: Spacing.one,
  },
  bulletRow: {
    flexDirection: 'row',
    gap: Spacing.one,
  },
  bulletDot: {
    lineHeight: 20,
  },
  bulletText: {
    flex: 1,
    lineHeight: 20,
  },
});
