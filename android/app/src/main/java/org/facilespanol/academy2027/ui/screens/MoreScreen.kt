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
import androidx.compose.material.icons.rounded.CompareArrows
import androidx.compose.material.icons.rounded.EditNote
import androidx.compose.material.icons.rounded.Explore
import androidx.compose.material.icons.rounded.FormatQuote
import androidx.compose.material.icons.rounded.LibraryBooks
import androidx.compose.material.icons.rounded.Person
import androidx.compose.material.icons.rounded.Public
import androidx.compose.material.icons.rounded.Quiz
import androidx.compose.material.icons.rounded.Route
import androidx.compose.material.icons.rounded.School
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
 * Academy Hub ("المزيد"): 100% free access to the 3D Academy Map, Academic Roadmap,
 * Placement Test, original CEFR studios, preserved 7 Packs (140 lessons), 9 Stories,
 * Don Mateo, 120 Library Lessons, 1000 Sentences, and Profile/Settings.
 * ZERO payments, ZERO ads, ZERO subscriptions, ZERO share.
 */
@Composable
fun MoreScreen(
    strings: AppStrings,
    userName: String,
    userLevel: String,
    onOpenTrainer: () -> Unit,
    onOpenProfile: () -> Unit,
    onOpenLessons: () -> Unit,
    onOpenSentences: () -> Unit,
    onOpenAcademyMap: () -> Unit = {},
    onOpenRoadmap: () -> Unit = {},
    onOpenPlacement: () -> Unit = {},
    onOpenAcademyLessons: () -> Unit = {},
    onOpenPacks: () -> Unit = {},
    onOpenStories: () -> Unit = {},
    onOpenRealLifeLab: () -> Unit = {},
    onOpenWriting: () -> Unit = {},
    onOpenDiffDictionary: () -> Unit = {}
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
                icon = Icons.Rounded.Explore,
                title = "خريطة الأكاديمية ثلاثية الأبعاد",
                subtitle = "Mapa 3D · 6 عوالم CEFR + ساحة الإتقان وبوابات ذهبية",
                borderAccent = GoldPrimary,
                onClick = onOpenAcademyMap
            )
        }

        item {
            MoreMenuCard(
                icon = Icons.Rounded.Route,
                title = "خارطة الطريق الأكاديمية",
                subtitle = "Hoja de Ruta · أعداد حقيقية شفافة بدون إحصاءات وهمية",
                borderAccent = GoldPrimary.copy(alpha = 0.65f),
                onClick = onOpenRoadmap
            )
        }

        item {
            MoreMenuCard(
                icon = Icons.Rounded.Quiz,
                title = "اختبار تحديد المستوى الحقيقي",
                subtitle = "Test de Nivel · 24 سؤالاً من A1 إلى C2 مع تحليل نقاط الضعف",
                onClick = onOpenPlacement
            )
        }

        item {
            MoreMenuCard(
                icon = Icons.Rounded.School,
                title = "دروس الأكاديمية الأصلية (13)",
                subtitle = "A1–C2+ · 11 عنصراً تعليمياً متكاملاً لكل درس",
                onClick = onOpenAcademyLessons
            )
        }

        item {
            MoreMenuCard(
                icon = Icons.Rounded.Public,
                title = "مختبر الحياة الواقعية (8 مواقف)",
                subtitle = "Laboratorio Real · إعلانات، قطارات، مطاعم، عقود ومراسلات",
                onClick = onOpenRealLifeLab
            )
        }

        item {
            MoreMenuCard(
                icon = Icons.Rounded.EditNote,
                title = "ورشة الكتابة والتصحيح (9 مهام)",
                subtitle = "Taller de Escritura · مقارنة النص الأصلي والمصحّح مع الشرح",
                onClick = onOpenWriting
            )
        }

        item {
            MoreMenuCard(
                icon = Icons.Rounded.CompareArrows,
                title = "قاموس الفروق الدقيقة (8 ثنائيات)",
                subtitle = "Ser/Estar · Por/Para · Saber/Conocer · Muy/Mucho...",
                onClick = onOpenDiffDictionary
            )
        }

        item {
            MoreMenuCard(
                icon = Icons.Rounded.LibraryBooks,
                title = "الحزم التعليمية السبع (140 درساً)",
                subtitle = "محتواك الأصلي محفوظ بالكامل ومجاني 100%",
                onClick = onOpenPacks
            )
        }

        item {
            MoreMenuCard(
                icon = Icons.Rounded.AutoStories,
                title = "مكتبة القراءة والقصص (9 قصص)",
                subtitle = "قصص متدرجة من A1 إلى C2 مع مفردات واختبار فهم",
                onClick = onOpenStories
            )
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
