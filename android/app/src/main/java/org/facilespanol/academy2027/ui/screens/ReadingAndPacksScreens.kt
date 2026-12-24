package org.facilespanol.academy2027.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.rounded.AutoStories
import androidx.compose.material.icons.rounded.LibraryBooks
import androidx.compose.material.icons.rounded.VolumeUp
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import org.facilespanol.academy2027.data.PackItem
import org.facilespanol.academy2027.data.PackLessonItem
import org.facilespanol.academy2027.data.StoryItem
import org.facilespanol.academy2027.ui.theme.CreamBackground
import org.facilespanol.academy2027.ui.theme.CreamBorder
import org.facilespanol.academy2027.ui.theme.CreamSurfaceMuted
import org.facilespanol.academy2027.ui.theme.GoldBright
import org.facilespanol.academy2027.ui.theme.GoldDark
import org.facilespanol.academy2027.ui.theme.GoldPrimary
import org.facilespanol.academy2027.ui.theme.GoldSoft
import org.facilespanol.academy2027.ui.theme.NavyDeep
import org.facilespanol.academy2027.ui.theme.NavyLight
import org.facilespanol.academy2027.ui.theme.NavyMid
import org.facilespanol.academy2027.ui.theme.TextSecondary
import org.facilespanol.academy2027.ui.theme.TurquoiseAccent

@Composable
fun ReadingStoriesListScreen(
    stories: List<StoryItem>,
    onOpenStory: (StoryItem) -> Unit,
    onBack: () -> Unit
) {
    LazyColumn(
        modifier = Modifier.fillMaxSize().background(CreamBackground),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Card(
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = NavyDeep),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(Brush.verticalGradient(listOf(NavyDeep, NavyMid, NavyLight)))
                        .padding(18.dp),
                    verticalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        IconButton(onClick = onBack, modifier = Modifier.size(32.dp)) {
                            Icon(Icons.AutoMirrored.Rounded.ArrowBack, contentDescription = "Back", tint = GoldBright)
                        }
                        Text("مكتبة القراءة والقصص (${stories.size})", style = MaterialTheme.typography.titleLarge, color = GoldBright, fontWeight = FontWeight.ExtraBold)
                    }
                    Text("جميع القصص الأصلية محفوظة ومتدرجة من A1 إلى C2 مع مفردات وتمارين فهم.", style = MaterialTheme.typography.bodyMedium, color = Color.White.copy(alpha = 0.88f))
                }
            }
        }
        items(stories, key = { it.id }) { story ->
            Card(
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, CreamBorder),
                modifier = Modifier.fillMaxWidth().clickable { onOpenStory(story) }
            ) {
                Row(
                    modifier = Modifier.padding(16.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Surface(shape = RoundedCornerShape(12.dp), color = CreamSurfaceMuted, modifier = Modifier.size(46.dp)) {
                        Icon(Icons.Rounded.AutoStories, contentDescription = null, tint = NavyDeep, modifier = Modifier.padding(11.dp))
                    }
                    Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(3.dp)) {
                        Text(story.titleAr, style = MaterialTheme.typography.titleMedium, color = NavyDeep, fontWeight = FontWeight.Bold)
                        CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                            Text(story.titleEs, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                        }
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            CefrBadge(level = story.level)
                            Text("${story.categoryAr} · ${story.questions.size} أسئلة", style = MaterialTheme.typography.labelSmall, color = TurquoiseAccent)
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun PreservedPacksBrowserScreen(
    packs: List<PackItem>,
    onSpeak: (String, Float) -> Unit,
    onStartPackLessonQuiz: (PackLessonItem) -> Unit,
    onBack: () -> Unit
) {
    var activePack by remember { mutableStateOf<PackItem?>(null) }
    var activeLesson by remember { mutableStateOf<PackLessonItem?>(null) }

    val lesson = activeLesson
    if (lesson != null) {
        LazyColumn(
            modifier = Modifier.fillMaxSize().background(CreamBackground),
            contentPadding = PaddingValues(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            item {
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    IconButton(onClick = { activeLesson = null }) {
                        Icon(Icons.AutoMirrored.Rounded.ArrowBack, contentDescription = "Back", tint = NavyDeep)
                    }
                    Column(modifier = Modifier.weight(1f)) {
                        Text(lesson.titleAr, style = MaterialTheme.typography.titleLarge, color = NavyDeep, fontWeight = FontWeight.ExtraBold)
                        Text("${lesson.level} · ${lesson.titleEs}", style = MaterialTheme.typography.labelMedium, color = GoldDark)
                    }
                }
            }
            item {
                Card(
                    shape = RoundedCornerShape(18.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    border = BorderStroke(1.dp, CreamBorder),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        Text(lesson.explanationAr, style = MaterialTheme.typography.bodyLarge, color = NavyDeep)
                        if (lesson.tipAr.isNotBlank()) {
                            Text("نصيحة: ${lesson.tipAr}", style = MaterialTheme.typography.bodyMedium, color = GoldDark, modifier = Modifier.fillMaxWidth().background(GoldSoft, RoundedCornerShape(10.dp)).padding(10.dp))
                        }
                    }
                }
            }
            if (lesson.examples.isNotEmpty()) {
                items(lesson.examples) { ex ->
                    Card(
                        shape = RoundedCornerShape(14.dp),
                        colors = CardDefaults.cardColors(containerColor = Color.White),
                        border = BorderStroke(1.dp, CreamBorder),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Row(modifier = Modifier.padding(12.dp), verticalAlignment = Alignment.CenterVertically) {
                            Column(modifier = Modifier.weight(1f)) {
                                CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                                    Text(ex.es, style = MaterialTheme.typography.bodyLarge, color = NavyDeep, fontWeight = FontWeight.SemiBold)
                                }
                                Text(ex.ar, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                            }
                            IconButton(onClick = { onSpeak(ex.es, 0.9f) }) {
                                Icon(Icons.Rounded.VolumeUp, contentDescription = null, tint = NavyDeep)
                            }
                        }
                    }
                }
            }
            if (lesson.quiz.isNotEmpty()) {
                item {
                    Button(
                        onClick = { onStartPackLessonQuiz(lesson) },
                        colors = ButtonDefaults.buttonColors(containerColor = NavyDeep, contentColor = GoldBright),
                        shape = RoundedCornerShape(16.dp),
                        modifier = Modifier.fillMaxWidth().height(50.dp)
                    ) {
                        Text("ابدأ اختبار الدرس (${lesson.quiz.size} أسئلة)", fontWeight = FontWeight.ExtraBold)
                    }
                }
            }
        }
        return
    }

    val pack = activePack
    if (pack != null) {
        LazyColumn(
            modifier = Modifier.fillMaxSize().background(CreamBackground),
            contentPadding = PaddingValues(16.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            item {
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    IconButton(onClick = { activePack = null }) {
                        Icon(Icons.AutoMirrored.Rounded.ArrowBack, contentDescription = "Back", tint = NavyDeep)
                    }
                    Column(modifier = Modifier.weight(1f)) {
                        Text(pack.titleAr, style = MaterialTheme.typography.titleLarge, color = NavyDeep, fontWeight = FontWeight.ExtraBold)
                        Text("${pack.titleEs} · ${pack.lessons.size} درساً مجانياً", style = MaterialTheme.typography.labelMedium, color = GoldDark)
                    }
                }
            }
            items(pack.lessons, key = { it.id }) { ls ->
                Card(
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    border = BorderStroke(1.dp, CreamBorder),
                    modifier = Modifier.fillMaxWidth().clickable { activeLesson = ls }
                ) {
                    Row(
                        modifier = Modifier.padding(14.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        CefrBadge(level = ls.level)
                        Column(modifier = Modifier.weight(1f)) {
                            Text(ls.titleAr, style = MaterialTheme.typography.titleSmall, color = NavyDeep, fontWeight = FontWeight.Bold)
                            Text(ls.titleEs, style = MaterialTheme.typography.bodySmall, color = TextSecondary)
                        }
                    }
                }
            }
        }
        return
    }

    LazyColumn(
        modifier = Modifier.fillMaxSize().background(CreamBackground),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Card(
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = NavyDeep),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(Brush.verticalGradient(listOf(NavyDeep, NavyMid, NavyLight)))
                        .padding(18.dp),
                    verticalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        IconButton(onClick = onBack, modifier = Modifier.size(32.dp)) {
                            Icon(Icons.AutoMirrored.Rounded.ArrowBack, contentDescription = "Back", tint = GoldBright)
                        }
                        Text("الحزم التعليمية السبع (140 درساً)", style = MaterialTheme.typography.titleLarge, color = GoldBright, fontWeight = FontWeight.ExtraBold)
                    }
                    Text("جميع الحزم والدروس الأصلية محفوظة بالكامل ومجانية 100% بدون أي إعلانات أو اشتراكات.", style = MaterialTheme.typography.bodyMedium, color = Color.White.copy(alpha = 0.88f))
                }
            }
        }
        items(packs, key = { it.id }) { p ->
            Card(
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, CreamBorder),
                modifier = Modifier.fillMaxWidth().clickable { activePack = p }
            ) {
                Row(
                    modifier = Modifier.padding(16.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Surface(shape = RoundedCornerShape(12.dp), color = CreamSurfaceMuted, modifier = Modifier.size(46.dp)) {
                        Icon(Icons.Rounded.LibraryBooks, contentDescription = null, tint = NavyDeep, modifier = Modifier.padding(11.dp))
                    }
                    Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(3.dp)) {
                        Text(p.titleAr, style = MaterialTheme.typography.titleMedium, color = NavyDeep, fontWeight = FontWeight.Bold)
                        CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                            Text(p.titleEs, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                        }
                        Text("${p.lessons.size} درساً · ${p.cefrRange}", style = MaterialTheme.typography.labelSmall, color = TurquoiseAccent, fontWeight = FontWeight.Bold)
                    }
                }
            }
        }
        item { Spacer(Modifier.height(10.dp)) }
    }
}
