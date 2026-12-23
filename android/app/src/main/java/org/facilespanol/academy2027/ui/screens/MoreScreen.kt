package org.facilespanol.academy2027.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.AutoAwesome
import androidx.compose.material.icons.rounded.AutoStories
import androidx.compose.material.icons.rounded.FormatQuote
import androidx.compose.material.icons.rounded.Person
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import org.facilespanol.academy2027.ui.theme.AppStrings
import org.facilespanol.academy2027.ui.theme.CreamBackground
import org.facilespanol.academy2027.ui.theme.CreamBorder
import org.facilespanol.academy2027.ui.theme.DarkGreen
import org.facilespanol.academy2027.ui.theme.DarkGreenLight
import org.facilespanol.academy2027.ui.theme.DarkGreenMid
import org.facilespanol.academy2027.ui.theme.DarkGreenSoft
import org.facilespanol.academy2027.ui.theme.GoldBright
import org.facilespanol.academy2027.ui.theme.GoldPrimary
import org.facilespanol.academy2027.ui.theme.TextSecondary

/**
 * 5th bottom tab ("المزيد"): clean, 100% free hub for Don Mateo,
 * 120 Lessons, 1000 Sentences & Exercises, and Profile/Settings.
 * ZERO payments, ZERO packages, ZERO share, ZERO messages.
 */
@Composable
fun MoreScreen(
    strings: AppStrings,
    userName: String,
    userLevel: String,
    onOpenTrainer: () -> Unit,
    onOpenProfile: () -> Unit,
    onOpenLessons: () -> Unit,
    onOpenSentences: () -> Unit
) {
    val displayName = userName.trim().ifBlank { strings.studentFallback }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(CreamBackground),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Card(
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = DarkGreen),
                elevation = CardDefaults.cardElevation(defaultElevation = 4.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(Brush.verticalGradient(listOf(DarkGreen, DarkGreenMid, DarkGreenLight)))
                        .padding(18.dp),
                    verticalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Text(
                        text = strings.moreTitle,
                        style = MaterialTheme.typography.headlineMedium,
                        color = Color.White,
                        fontWeight = FontWeight.ExtraBold
                    )
                    Text(
                        text = strings.moreSubtitle,
                        style = MaterialTheme.typography.bodyMedium,
                        color = GoldBright
                    )
                    Surface(
                        shape = RoundedCornerShape(10.dp),
                        color = Color.White.copy(alpha = 0.16f)
                    ) {
                        Text(
                            text = strings.freeOpenBadge,
                            color = GoldBright,
                            style = MaterialTheme.typography.labelMedium,
                            fontWeight = FontWeight.Bold,
                            modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp)
                        )
                    }
                }
            }
        }

        item {
            MoreMenuCard(
                icon = Icons.Rounded.AutoAwesome,
                title = strings.donMateoTitle,
                subtitle = strings.donMateoSubtitle,
                borderAccent = GoldPrimary,
                onClick = onOpenTrainer
            )
        }

        item {
            MoreMenuCard(
                icon = Icons.Rounded.AutoStories,
                title = "${strings.libraryTabLessons} (120)",
                subtitle = strings.vocabCountNote,
                onClick = onOpenLessons
            )
        }

        item {
            MoreMenuCard(
                icon = Icons.Rounded.FormatQuote,
                title = "${strings.libraryTabSentences} (1000)",
                subtitle = strings.vocabCountNote,
                onClick = onOpenSentences
            )
        }

        item {
            MoreMenuCard(
                icon = Icons.Rounded.Person,
                title = strings.profileTitle,
                subtitle = "$displayName · ${strings.levelLabel}: $userLevel",
                onClick = onOpenProfile
            )
        }
    }
}

@Composable
private fun MoreMenuCard(
    icon: ImageVector,
    title: String,
    subtitle: String,
    borderAccent: Color = CreamBorder,
    onClick: () -> Unit
) {
    Card(
        shape = RoundedCornerShape(20.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        border = BorderStroke(1.dp, borderAccent),
        elevation = CardDefaults.cardElevation(defaultElevation = 3.dp),
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(16.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Surface(
                shape = RoundedCornerShape(14.dp),
                color = DarkGreenSoft,
                modifier = Modifier.size(46.dp)
            ) {
                Icon(
                    imageVector = icon,
                    contentDescription = null,
                    tint = DarkGreen,
                    modifier = Modifier.padding(11.dp)
                )
            }
            Column(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                Text(
                    text = title,
                    style = MaterialTheme.typography.titleMedium,
                    color = DarkGreen,
                    fontWeight = FontWeight.Bold
                )
                Text(
                    text = subtitle,
                    style = MaterialTheme.typography.bodyMedium,
                    color = TextSecondary
                )
            }
        }
    }
}
