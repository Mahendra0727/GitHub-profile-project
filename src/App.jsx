import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import ReactECharts from "echarts-for-react";

import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  Divider,
  IconButton,
  Link,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import GitHubIcon from "@mui/icons-material/GitHub";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import AddIcon from "@mui/icons-material/Add";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import CallSplitIcon from "@mui/icons-material/CallSplit";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import LinkOutlinedIcon from "@mui/icons-material/LinkOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";

const USERNAME = "shreeramk";

const API = {
  profile: `https://api.github.com/users/${USERNAME}`,
  repositories: `https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=100`,
  contributions: `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=all`,
};

const githubApi = axios.create({
  headers: {
    Accept: "application/vnd.github+json",
  },
});

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const getWebsiteUrl = (url) => {
  if (!url) return "";
  return url.startsWith("http") ? url : `https://${url}`;
};

// Top navigation

function Header({ profile }) {
  return (
    <Box
      sx={{
        bgcolor: "#f6f8fa",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Container maxWidth="xl">
        <Stack
          direction="row"
          alignItems="center"
          spacing={1.5}
          sx={{ minHeight: 64 }}
        >
          <IconButton size="small">
            <MenuIcon />
          </IconButton>

          <GitHubIcon sx={{ fontSize: 32 }} />

          <Box sx={{ flexGrow: 1 }} />

          <Button
            size="small"
            variant="outlined"
            color="inherit"
            startIcon={<SearchIcon />}
            sx={{
              color: "text.secondary",
              borderColor: "divider",
              display: { xs: "none", sm: "flex" },
            }}
          >
            Search or jump to...
          </Button>

          <IconButton size="small">
            <NotificationsNoneIcon />
          </IconButton>

          <IconButton size="small">
            <AddIcon />
          </IconButton>

          <Avatar src={profile?.avatar_url} sx={{ width: 30, height: 30 }} />
        </Stack>
      </Container>
    </Box>
  );
}

// Profile sidebar

function ProfileSidebar({ profile, loading, error }) {
  if (loading) {
    return (
      <Stack alignItems="center" sx={{ py: 4 }}>
        <CircularProgress size={28} />
      </Stack>
    );
  }

  if (error || !profile) {
    return <Alert severity="error">{error || "Profile unavailable"}</Alert>;
  }

  const website = getWebsiteUrl(profile.blog);

  const details = [
    profile.company && {
      icon: <BusinessOutlinedIcon />,
      value: profile.company,
    },
    profile.location && {
      icon: <PlaceOutlinedIcon />,
      value: profile.location,
    },
    website && {
      icon: <LinkOutlinedIcon />,
      value: profile.blog,
      href: website,
    },
    profile.email && {
      icon: <EmailOutlinedIcon />,
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    profile.twitter_username && {
      icon: <GroupsOutlinedIcon />,
      value: `@${profile.twitter_username}`,
      href: `https://twitter.com/${profile.twitter_username}`,
    },
  ].filter(Boolean);

  return (
    <Stack spacing={1.5}>
      <Box sx={{ position: "relative", mb: 1 }}>
        <Avatar
          src={profile.avatar_url}
          alt={profile.name || profile.login}
          sx={{
            width: { xs: 150, md: 220 },
            height: { xs: 150, md: 220 },
            border: "1px solid #d1d9e0",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            bottom: 8,
            right: { xs: "calc(100% - 145px)", md: 8 },
            bgcolor: "background.paper",
            border: "1px solid",
            borderColor: "divider",
            borderRadius: "50%",
            width: 30,
            height: 30,
            display: "grid",
            placeItems: "center",
          }}
        >
          <span>😊</span>
        </Box>
      </Box>

      <Box>
        <Typography variant="h5">{profile.name || profile.login}</Typography>
        <Typography color="text.secondary">{profile.login}</Typography>
      </Box>

      <Button
        fullWidth
        variant="outlined"
        color="inherit"
        size="small"
        onClick={() => window.open(profile.html_url, "_blank")}
      >
        Follow
      </Button>

      {profile.bio && (
        <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
          {profile.bio}
        </Typography>
      )}

      <Stack direction="row" alignItems="center" spacing={0.7}>
        <GroupsOutlinedIcon sx={{ fontSize: 15 }} />
        <Typography variant="body2">
          <b>{profile.followers}</b> followers · <b>{profile.following}</b>{" "}
          following
        </Typography>
      </Stack>

      <Stack spacing={1}>
        {details.map((detail, index) => (
          <Stack
            key={`${detail.value}-${index}`}
            direction="row"
            spacing={1}
            alignItems="center"
          >
            <Box sx={{ display: "flex", color: "text.secondary" }}>
              {detail.icon}
            </Box>

            {detail.href ? (
              <Link
                href={detail.href}
                target="_blank"
                underline="hover"
                variant="body2"
                sx={{ overflowWrap: "anywhere" }}
              >
                {detail.value}
              </Link>
            ) : (
              <Typography variant="body2">{detail.value}</Typography>
            )}
          </Stack>
        ))}

        <Stack direction="row" spacing={1} alignItems="center">
          <GitHubIcon sx={{ fontSize: 15, color: "text.secondary" }} />
          <Link
            href={profile.html_url}
            target="_blank"
            underline="hover"
            variant="body2"
          >
            {profile.html_url?.replace("https://", "")}
          </Link>
        </Stack>
      </Stack>

      <Divider />

      <Typography fontWeight={600} variant="body2">
        GitHub profile information
      </Typography>

      <Stack spacing={0.7}>
        <Typography variant="body2">
          Public repositories: <b>{profile.public_repos}</b>
        </Typography>
        <Typography variant="body2">
          Public gists: <b>{profile.public_gists}</b>
        </Typography>
        <Typography variant="body2">
          Account created: <b>{formatDate(profile.created_at)}</b>
        </Typography>
      </Stack>

      <Divider />

      <Link
        href={`${profile.html_url}?tab=achievements`}
        target="_blank"
        underline="hover"
        variant="body2"
      >
        View GitHub achievements
      </Link>

      <Divider />

      <Link
        href={`${profile.html_url}/report`}
        target="_blank"
        underline="hover"
        variant="body2"
      >
        Block or report user
      </Link>
    </Stack>
  );
}

// Repository card

function RepositoryCard({ repository }) {
  return (
    <Card sx={{ height: "100%" }}>
      <CardContent sx={{ p: 1.5, "&:last-child": { pb: 1.5 } }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          spacing={1}
        >
          <Link
            href={repository.html_url}
            target="_blank"
            underline="hover"
            fontWeight={600}
            variant="body2"
          >
            {repository.name}
          </Link>

          <Chip
            label={repository.private ? "Private" : "Public"}
            size="small"
            variant="outlined"
            sx={{ height: 19, fontSize: 10 }}
          />
        </Stack>

        {repository.fork && repository.parent && (
          <Typography
            variant="caption"
            color="text.secondary"
            display="block"
            sx={{ mt: 0.4 }}
          >
            Forked from{" "}
            <Link
              href={repository.parent.html_url}
              target="_blank"
              underline="hover"
              color="inherit"
            >
              {repository.parent.full_name}
            </Link>
          </Typography>
        )}

        <Typography
          variant="caption"
          color="text.secondary"
          display="block"
          sx={{ mt: 1, minHeight: 30, lineHeight: 1.5 }}
        >
          {repository.description || "No description provided."}
        </Typography>

        <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 1 }}>
          {repository.language && (
            <Stack direction="row" spacing={0.5} alignItems="center">
              <CodeOutlinedIcon
                sx={{ fontSize: 13, color: "text.secondary" }}
              />
              <Typography variant="caption">{repository.language}</Typography>
            </Stack>
          )}

          <Stack direction="row" spacing={0.4} alignItems="center">
            <StarBorderIcon sx={{ fontSize: 13 }} />
            <Typography variant="caption">
              {repository.stargazers_count}
            </Typography>
          </Stack>

          <Stack direction="row" spacing={0.4} alignItems="center">
            <CallSplitIcon sx={{ fontSize: 13 }} />
            <Typography variant="caption">{repository.forks_count}</Typography>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}

// Contributions heatmap

function ContributionHeatmap({
  contributions,
  selectedYear,
  setSelectedYear,
  loading,
  error,
}) {
  const yearContributions = useMemo(
    () =>
      contributions.filter(
        (item) => new Date(item.date).getFullYear() === selectedYear,
      ),
    [contributions, selectedYear],
  );

  const total = yearContributions.reduce((sum, item) => sum + item.count, 0);

  const years = useMemo(
    () =>
      [
        ...new Set(
          contributions.map((item) => new Date(item.date).getFullYear()),
        ),
      ].sort((a, b) => b - a),
    [contributions],
  );

  const chartOption = useMemo(() => {
    if (!yearContributions.length) return {};

    return {
      tooltip: {
        formatter: (params) =>
          `${params.value[1]} contributions on ${params.value[0]}`,
      },
      visualMap: {
        min: 0,
        max: Math.max(...yearContributions.map((item) => item.count), 1),
        show: false,
        inRange: {
          color: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
        },
      },
      calendar: {
        top: 25,
        left: 35,
        right: 12,
        bottom: 28,
        range: String(selectedYear),
        cellSize: [12, 12],
        itemStyle: {
          borderWidth: 2,
          borderColor: "#ffffff",
          borderRadius: 2,
        },
        yearLabel: { show: false },
        monthLabel: {
          color: "#656d76",
          fontSize: 10,
        },
        dayLabel: {
          firstDay: 1,
          color: "#656d76",
          fontSize: 9,
        },
      },
      series: [
        {
          type: "heatmap",
          coordinateSystem: "calendar",
          data: yearContributions.map((item) => [item.date, item.count]),
        },
      ],
    };
  }, [yearContributions, selectedYear]);

  return (
    <Card>
      <CardContent sx={{ p: 1.5 }}>
        <Typography variant="body2" sx={{ mb: 1 }}>
          <b>{total.toLocaleString()}</b> contributions in {selectedYear}
        </Typography>

        {loading ? (
          <Box sx={{ py: 4, textAlign: "center" }}>
            <CircularProgress size={25} />
          </Box>
        ) : error ? (
          <Alert severity="warning">{error}</Alert>
        ) : yearContributions.length ? (
          <>
            <ReactECharts
              option={chartOption}
              notMerge
              style={{ height: 145, width: "100%" }}
            />

            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <Link
                href="https://docs.github.com/en/account-and-profile"
                target="_blank"
                underline="hover"
                variant="caption"
              >
                Learn how we count contributions
              </Link>

              <Stack direction="row" spacing={0.4} alignItems="center">
                <Typography variant="caption">Less</Typography>
                {["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"].map(
                  (color) => (
                    <Box
                      key={color}
                      sx={{
                        width: 9,
                        height: 9,
                        borderRadius: "2px",
                        bgcolor: color,
                      }}
                    />
                  ),
                )}
                <Typography variant="caption">More</Typography>
              </Stack>
            </Stack>
          </>
        ) : (
          <Typography variant="body2" color="text.secondary">
            No contribution data available for this year.
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}

// Contribution activity calculated from contribution API data

function ContributionActivity({ contributions, selectedYear }) {
  const monthlyActivity = useMemo(() => {
    const grouped = contributions.reduce((result, item) => {
      const date = new Date(item.date);

      if (date.getFullYear() !== selectedYear || item.count === 0) {
        return result;
      }

      const key = `${date.getFullYear()}-${date.getMonth()}`;

      if (!result[key]) {
        result[key] = {
          year: date.getFullYear(),
          month: date.getMonth(),
          count: 0,
        };
      }

      result[key].count += item.count;
      return result;
    }, {});

    return Object.values(grouped).sort((a, b) => b.month - a.month);
  }, [contributions, selectedYear]);

  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="body2" sx={{ mb: 2 }}>
        Contribution activity
      </Typography>

      {monthlyActivity.length ? (
        <Stack spacing={0}>
          {monthlyActivity.map((activity) => {
            const monthName = new Date(
              activity.year,
              activity.month,
            ).toLocaleString("en-US", { month: "long" });

            const start = new Date(activity.year, activity.month, 1);
            const end = new Date(activity.year, activity.month + 1, 0);

            return (
              <Box key={`${activity.year}-${activity.month}`}>
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1}
                  sx={{ mb: 1 }}
                >
                  <Typography
                    variant="caption"
                    fontWeight={600}
                    sx={{ whiteSpace: "nowrap" }}
                  >
                    {monthName} {activity.year}
                  </Typography>
                  <Divider sx={{ flexGrow: 1 }} />
                </Stack>

                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1}
                  sx={{ pb: 2, pl: 1 }}
                >
                  <CalendarTodayOutlinedIcon
                    sx={{ fontSize: 15, color: "text.secondary" }}
                  />

                  <Typography variant="body2">
                    {activity.count.toLocaleString()} contributions
                  </Typography>

                  <Box sx={{ flexGrow: 1 }} />

                  <Typography variant="caption" color="text.secondary">
                    {formatDate(start)} – {formatDate(end)}
                  </Typography>
                </Stack>
              </Box>
            );
          })}
        </Stack>
      ) : (
        <Typography variant="body2" color="text.secondary">
          No contribution activity for this year.
        </Typography>
      )}
    </Box>
  );
}

// Repository language summary

function RepositoryLanguages({ repositories }) {
  const languageCounts = repositories.reduce((result, repo) => {
    if (repo.language) {
      result[repo.language] = (result[repo.language] || 0) + 1;
    }
    return result;
  }, {});

  const languages = Object.entries(languageCounts).sort((a, b) => b[1] - a[1]);

  if (!languages.length) return null;

  return (
    <Card sx={{ mt: 2 }}>
      <CardContent sx={{ p: 1.5 }}>
        <Typography variant="body2" fontWeight={600} sx={{ mb: 1.5 }}>
          Languages
        </Typography>

        <Stack spacing={1}>
          {languages.map(([language, count]) => (
            <Stack
              key={language}
              direction="row"
              justifyContent="space-between"
            >
              <Typography variant="body2">{language}</Typography>
              <Typography variant="caption" color="text.secondary">
                {count} repositories
              </Typography>
            </Stack>
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}

// Overview activity panel

function ActivityOverview({ repositories }) {
  const totalStars = repositories.reduce(
    (sum, repo) => sum + (repo.stargazers_count || 0),
    0,
  );

  const totalForks = repositories.reduce(
    (sum, repo) => sum + (repo.forks_count || 0),
    0,
  );

  const totalOpenIssues = repositories.reduce(
    (sum, repo) => sum + (repo.open_issues_count || 0),
    0,
  );

  const stats = [
    { label: "Stars", value: totalStars },
    { label: "Forks", value: totalForks },
    { label: "Open issues", value: totalOpenIssues },
  ];

  return (
    <Card sx={{ mt: 2 }}>
      <CardContent sx={{ p: 1.5 }}>
        <Typography variant="body2" fontWeight={600} sx={{ mb: 2 }}>
          Repository overview
        </Typography>

        <Stack
          direction="row"
          divider={<Divider orientation="vertical" flexItem />}
          justifyContent="space-around"
          sx={{ textAlign: "center" }}
        >
          {stats.map((stat) => (
            <Box key={stat.label} sx={{ flex: 1 }}>
              <Typography variant="h6">{stat.value}</Typography>
              <Typography variant="caption" color="text.secondary">
                {stat.label}
              </Typography>
            </Box>
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}

// Empty tab state

function EmptyState({ title, description }) {
  return (
    <Card sx={{ mt: 2 }}>
      <CardContent sx={{ textAlign: "center", py: 8 }}>
        <Typography variant="h6">{title}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
}

// Main application

export default function App() {
  const [profile, setProfile] = useState(null);
  const [repositories, setRepositories] = useState([]);
  const [contributions, setContributions] = useState([]);

  const [profileLoading, setProfileLoading] = useState(true);
  const [repositoriesLoading, setRepositoriesLoading] = useState(true);
  const [contributionsLoading, setContributionsLoading] = useState(true);

  const [profileError, setProfileError] = useState("");
  const [repositoriesError, setRepositoriesError] = useState("");
  const [contributionsError, setContributionsError] = useState("");

  const [activeTab, setActiveTab] = useState(0);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  useEffect(() => {
    let isActive = true;

    async function fetchProfile() {
      try {
        const { data } = await githubApi.get(API.profile);
        if (isActive) setProfile(data);
      } catch (error) {
        if (isActive) {
          setProfileError(
            error.response?.status === 403
              ? "GitHub API rate limit reached."
              : "Unable to fetch profile.",
          );
        }
      } finally {
        if (isActive) setProfileLoading(false);
      }
    }

    async function fetchRepositories() {
      try {
        const { data } = await githubApi.get(API.repositories);
        if (isActive) setRepositories(data);
      } catch (error) {
        if (isActive) {
          setRepositoriesError(
            error.response?.status === 403
              ? "GitHub API rate limit reached."
              : "Unable to fetch repositories.",
          );
        }
      } finally {
        if (isActive) setRepositoriesLoading(false);
      }
    }

    async function fetchContributions() {
      try {
        const { data } = await axios.get(API.contributions);

        if (isActive) {
          const contributionList = data.contributions || [];
          setContributions(contributionList);

          const availableYears = contributionList
            .map((item) => new Date(item.date).getFullYear())
            .filter(Number.isFinite);

          if (availableYears.length) {
            setSelectedYear(Math.max(...availableYears));
          }
        }
      } catch {
        if (isActive) {
          setContributionsError("Unable to fetch contributions.");
        }
      } finally {
        if (isActive) setContributionsLoading(false);
      }
    }

    fetchProfile();
    fetchRepositories();
    fetchContributions();

    return () => {
      isActive = false;
    };
  }, []);

  const sortedRepositories = useMemo(
    () =>
      [...repositories].sort(
        (a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0),
      ),
    [repositories],
  );

  const totalStars = repositories.reduce(
    (sum, repo) => sum + (repo.stargazers_count || 0),
    0,
  );

  const tabs = [
    {
      label: "Overview",
      icon: <DashboardOutlinedIcon />,
    },
    {
      label: "Repositories",
      icon: <MenuBookOutlinedIcon />,
      count: profile?.public_repos,
    },
    {
      label: "Projects",
      icon: <DashboardOutlinedIcon />,
    },
    {
      label: "Packages",
      icon: <Inventory2OutlinedIcon />,
    },
    {
      label: "Stars",
      icon: <StarBorderIcon />,
      count: totalStars,
    },
  ];

  const years = [
    ...new Set(contributions.map((item) => new Date(item.date).getFullYear())),
  ].sort((a, b) => b - a);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#ffffff" }}>
      <Header profile={profile} />

      <Container maxWidth="lg" sx={{ px: { xs: 2, md: 3 } }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "250px minmax(0, 1fr)",
            },
            gap: { xs: 3, md: 3 },
            mt: { xs: 2, md: 0 },
          }}
        >
          {/* Left profile panel */}

          <Box
            sx={{
              pt: { xs: 0, md: 2 },
              position: { md: "relative" },
            }}
          >
            <ProfileSidebar
              profile={profile}
              loading={profileLoading}
              error={profileError}
            />
          </Box>

          {/* Main profile content */}

          <Box sx={{ minWidth: 0 }}>
            <Tabs
              value={activeTab}
              onChange={(event, value) => setActiveTab(value)}
              variant="scrollable"
              scrollButtons="auto"
              sx={{
                borderBottom: 1,
                borderColor: "divider",
                minHeight: 42,
                "& .Mui-selected": {
                  color: "#1f2328 !important",
                  fontWeight: 600,
                },
                "& .MuiTabs-indicator": {
                  height: 2,
                  backgroundColor: "#fd8c73",
                },
              }}
            >
              {tabs.map((tab) => (
                <Tab
                  key={tab.label}
                  icon={tab.icon}
                  iconPosition="start"
                  label={
                    <Stack direction="row" alignItems="center" spacing={0.6}>
                      <span>{tab.label}</span>
                      {tab.count !== undefined && (
                        <Chip
                          label={tab.count}
                          size="small"
                          sx={{
                            height: 17,
                            fontSize: 10,
                            bgcolor: "#eff1f3",
                          }}
                        />
                      )}
                    </Stack>
                  }
                />
              ))}
            </Tabs>

            {/* Overview */}

            {activeTab === 0 && (
              <Box sx={{ pt: 2 }}>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  Popular repositories
                </Typography>

                {repositoriesLoading ? (
                  <Box sx={{ textAlign: "center", py: 4 }}>
                    <CircularProgress size={26} />
                  </Box>
                ) : repositoriesError ? (
                  <Alert severity="error">{repositoriesError}</Alert>
                ) : (
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: {
                        xs: "1fr",
                        sm: "repeat(2, minmax(0, 1fr))",
                      },
                      gap: 1.5,
                    }}
                  >
                    {sortedRepositories.slice(0, 6).map((repository) => (
                      <RepositoryCard
                        key={repository.id}
                        repository={repository}
                      />
                    ))}
                  </Box>
                )}

                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "1fr",
                      md: "minmax(0, 1fr) 58px",
                    },
                    gap: 1.5,
                    mt: 2.5,
                  }}
                >
                  <Stack spacing={2}>
                    <ContributionHeatmap
                      contributions={contributions}
                      selectedYear={selectedYear}
                      setSelectedYear={setSelectedYear}
                      loading={contributionsLoading}
                      error={contributionsError}
                    />

                    {!repositoriesLoading && !repositoriesError && (
                      <ActivityOverview repositories={repositories} />
                    )}

                    {!contributionsLoading && !contributionsError && (
                      <ContributionActivity
                        contributions={contributions}
                        selectedYear={selectedYear}
                      />
                    )}
                  </Stack>

                  {/* Year selector */}

                  <Stack
                    spacing={0.4}
                    sx={{
                      display: { xs: "none", md: "flex" },
                      alignItems: "stretch",
                      maxHeight: 350,
                      overflowY: "auto",
                    }}
                  >
                    {years.map((year) => (
                      <Button
                        key={year}
                        size="small"
                        variant={selectedYear === year ? "contained" : "text"}
                        onClick={() => setSelectedYear(year)}
                        sx={{
                          minWidth: 0,
                          fontSize: 10,
                          py: 0.5,
                          justifyContent: "center",
                        }}
                      >
                        {year}
                      </Button>
                    ))}
                  </Stack>
                </Box>
              </Box>
            )}

            {/* Repositories */}

            {activeTab === 1 && (
              <Box sx={{ pt: 2 }}>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  {repositories.length} repositories
                </Typography>

                {repositoriesLoading ? (
                  <Box sx={{ textAlign: "center", py: 4 }}>
                    <CircularProgress size={26} />
                  </Box>
                ) : repositoriesError ? (
                  <Alert severity="error">{repositoriesError}</Alert>
                ) : repositories.length ? (
                  <Stack spacing={1.5}>
                    {repositories.map((repository) => (
                      <RepositoryCard
                        key={repository.id}
                        repository={repository}
                      />
                    ))}
                  </Stack>
                ) : (
                  <EmptyState
                    title="No repositories found"
                    description="No public repositories were returned by the GitHub API."
                  />
                )}
              </Box>
            )}

            {/* Projects */}

            {activeTab === 2 && (
              <EmptyState
                title="No projects found"
                description="There are no project records available from the APIs used in this assessment."
              />
            )}

            {/* Packages */}

            {activeTab === 3 && (
              <EmptyState
                title="No packages found"
                description="There are no package records available from the APIs used in this assessment."
              />
            )}

            {/* Stars */}

            {activeTab === 4 && (
              <Box sx={{ pt: 2 }}>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  Star count shown from the repositories API response.
                </Typography>

                <Stack spacing={1.5}>
                  {sortedRepositories
                    .filter((repository) => repository.stargazers_count > 0)
                    .map((repository) => (
                      <RepositoryCard
                        key={repository.id}
                        repository={repository}
                      />
                    ))}
                </Stack>
              </Box>
            )}
          </Box>
        </Box>

        {/* Footer */}

        <Divider sx={{ mt: 5 }} />

        <Stack
          direction="row"
          alignItems="center"
          justifyContent="center"
          flexWrap="wrap"
          gap={2}
          sx={{ py: 3 }}
        >
          <GitHubIcon sx={{ fontSize: 18, color: "text.secondary" }} />

          <Typography variant="caption" color="text.secondary">
            © {new Date().getFullYear()} GitHub, Inc.
          </Typography>

          {[
            "Terms",
            "Privacy",
            "Security",
            "Status",
            "Community",
            "Docs",
            "Contact",
          ].map((item) => (
            <Link
              key={item}
              href="https://github.com"
              target="_blank"
              underline="hover"
              variant="caption"
            >
              {item}
            </Link>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
