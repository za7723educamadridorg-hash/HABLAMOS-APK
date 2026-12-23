package org.facilespanol.academy2027.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Bookmark
import androidx.compose.material.icons.rounded.BookmarkBorder
import androidx.compose.material.icons.rounded.Quiz
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material.icons.rounded.VolumeUp
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import org.facilespanol.academy2027.database.VocabWordEntity
import org.facilespanol.academy2027.ui.theme.CreamBackground
import org.facilespanol.academy2027.ui.theme.CreamBorder
import org.facilespanol.academy2027.ui.theme.CreamSurfaceMuted
import org.facilespanol.academy2027.ui.theme.DarkGreen
import org.facilespanol.academy2027.ui.theme.GoldDark
import org.facilespanol.academy2027.ui.theme.GoldPrimary
import org.facilespanol.academy2027.ui.theme.TextSecondary

@Composable
fun VocabularyScreen(
    words: List<VocabWordEntity>,
    initialSavedOnly: Boolean = false,
    onBackHome: () -> Unit,
    onSpeak: (String, Float) -> Unit,
    onToggleSave: (String, Boolean) -> Unit,
    onToggleMastered: (String, Boolean) -> Unit,
    onStartVocabQuiz: (Boolean) -> Unit
) {
    var search by remember { mutableStateOf("") }
    var selectedCategory by remember { mutableStateOf(if (initialSavedOnly) "المحفوظة" else "جميع التصنيفات") }
    var selectedLevel by remember { mutableStateOf("الكل") }
    var flashcardMode by remember { mutableStateOf(false) }

    val levels = listOf("الكل", "A1", "A2", "B1", "B2", "C1", "C2")
    val categories = remember(words) {
        listOf("جميع التصنيفات", "المحفوظة") + words.map { it.categoryAr }.distinct().sorted()
    }

    val filtered = remember(words, search, selectedCategory, selectedLevel) {
        words.filter { w ->
            val catOk = when (selectedCategory) {
                "جميع التصنيفات" -> true
                "المحفوظة" -> w.saved
                else -> w.categoryAr == selectedCategory
            }
            val lvlOk = selectedLevel == "الكل" || w.level == selectedLevel
            val q = search.trim().lowercase()
            val qOk = q.isEmpty() ||
                w.spanish.lowercase().contains(q) ||
                w.arabic.contains(q) ||
                w.exampleEs.lowercase().contains(q)
            catOk && lvlOk && qOk
        }
    }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(CreamBackground),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        // Header Card matching screenshot
        item {
            Card(
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, CreamBorder),
                elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = "موسوعة المفردات الإسبانية",
                                style = MaterialTheme.typography.headlineMedium,
                                color = DarkGreen
                            )
                            Text(
                                text = "${words.size} كلمة موثقة · النطق الصوتي · الأمثلة والسياق",
                                style = MaterialTheme.typography.bodyMedium,
                                color = TextSecondary
                            )
                        }
                        BackToHomeButton(onClick = onBackHome)
                    }
                    Spacer(Modifier.height(12.dp))
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(8.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Surface(
                            shape = RoundedCornerShape(14.dp),
                            color = CreamSurfaceMuted,
                            border = BorderStroke(1.dp, CreamBorder)
                        ) {
                            Row(modifier = Modifier.padding(4.dp)) {
                                Surface(
                                    shape = RoundedCornerShape(10.dp),
                                    color = if (!flashcardMode) DarkGreen else Color.Transparent,
                                    modifier = Modifier.clickable { flashcardMode = false }
                                ) {
                                    Text(
                                        text = "بطاقات",
                                        color = if (!flashcardMode) Color.White else DarkGreen,
                                        style = MaterialTheme.typography.labelLarge,
                                        modifier = Modifier.padding(horizontal = 14.dp, vertical = 8.dp)
                                    )
                                }
                                Surface(
                                    shape = RoundedCornerShape(10.dp),
                                    color = if (flashcardMode) DarkGreen else Color.Transparent,
                                    modifier = Modifier.clickable { flashcardMode = true }
                                ) {
                                    Text(
                                        text = "بطاقات تقليب",
                                        color = if (flashcardMode) Color.White else DarkGreen,
                                        style = MaterialTheme.typography.labelLarge,
                                        modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp)
                                    )
                                }
                            }
                        }
                        Button(
                            onClick = { onStartVocabQuiz(selectedCategory == "المحفوظة") },
                            colors = ButtonDefaults.buttonColors(containerColor = GoldPrimary, contentColor = DarkGreen),
                            shape = RoundedCornerShape(12.dp),
                            modifier = Modifier.weight(1f)
                        ) {
                            Icon(Icons.Rounded.Quiz, contentDescription = null, modifier = Modifier.size(16.dp))
                            Spacer(Modifier.width(4.dp))
                            Text("اختبار", fontWeight = FontWeight.Bold)
                        }
                    }
                }
            }
        }

        // Search Bar
        item {
            OutlinedTextField(
                value = search,
                onValueChange = { search = it },
                placeholder = { Text("ابحث بالإسبانية أو العربية (مثال: Despertarse, سفر)...") },
                leadingIcon = { Icon(Icons.Rounded.Search, contentDescription = null, tint = TextSecondary) },
                singleLine = true,
                shape = RoundedCornerShape(18.dp),
                colors = OutlinedTextFieldDefaults.colors(
                    focusedContainerColor = Color.White,
                    unfocusedContainerColor = Color.White,
                    focusedBorderColor = DarkGreen,
                    unfocusedBorderColor = CreamBorder
                ),
                modifier = Modifier.fillMaxWidth()
            )
        }

        // Category chips
        item {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                categories.forEach { cat ->
                    FilterCategoryChip(
                        label = cat,
                        selected = selectedCategory == cat,
                        activeColor = DarkGreen,
                        onClick = { selectedCategory = cat }
                    )
                }
            }
        }

        // Level chips (gold active like screenshot)
        item {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text("المستوى:", style = MaterialTheme.typography.labelLarge, color = TextSecondary)
                levels.forEach { lvl ->
                    FilterLevelChip(
                        label = lvl,
                        selected = selectedLevel == lvl,
                        useGoldActive = true,
                        onClick = { selectedLevel = lvl }
                    )
                }
            }
        }

        if (filtered.isEmpty()) {
            item {
                Card(
                    shape = RoundedCornerShape(18.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    border = BorderStroke(1.dp, CreamBorder),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text(
                        text = "لا توجد مفردات مطابقة حالياً.",
                        style = MaterialTheme.typography.bodyLarge,
                        color = TextSecondary,
                        modifier = Modifier.padding(20.dp)
                    )
                }
            }
        } else {
            items(filtered, key = { it.id }) { word ->
                if (flashcardMode) {
                    VocabFlipCard(
                        word = word,
                        onSpeak = onSpeak,
                        onToggleSave = onToggleSave,
                        onToggleMastered = onToggleMastered
                    )
                } else {
                    VocabDetailCard(
                        word = word,
                        onSpeak = onSpeak,
                        onToggleSave = onToggleSave,
                        onToggleMastered = onToggleMastered
                    )
                }
            }
        }

        item { Spacer(Modifier.height(14.dp)) }
    }
}

@Composable
private fun VocabDetailCard(
    word: VocabWordEntity,
    onSpeak: (String, Float) -> Unit,
    onToggleSave: (String, Boolean) -> Unit,
    onToggleMastered: (String, Boolean) -> Unit
) {
    Card(
        shape = RoundedCornerShape(22.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        border = BorderStroke(1.dp, if (word.saved) GoldPrimary else CreamBorder),
        elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
        modifier = Modifier.fillMaxWidth()
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.Top
            ) {
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    Surface(
                        shape = RoundedCornerShape(12.dp),
                        color = CreamSurfaceMuted,
                        border = BorderStroke(1.dp, CreamBorder),
                        modifier = Modifier
                            .size(44.dp)
                            .clickable { onSpeak(word.spanish, 0.95f) }
                    ) {
                        Box(contentAlignment = Alignment.Center) {
                            Icon(Icons.Rounded.VolumeUp, contentDescription = "نطق", tint = DarkGreen)
                        }
                    }
                    Surface(
                        shape = RoundedCornerShape(12.dp),
                        color = if (word.saved) GoldPrimary.copy(alpha = 0.25f) else CreamSurfaceMuted,
                        border = BorderStroke(1.dp, if (word.saved) GoldDark else CreamBorder),
                        modifier = Modifier
                            .size(44.dp)
                            .clickable { onToggleSave(word.id, word.saved) }
                    ) {
                        Box(contentAlignment = Alignment.Center) {
                            Icon(
                                imageVector = if (word.saved) Icons.Rounded.Bookmark else Icons.Rounded.BookmarkBorder,
                                contentDescription = "حفظ",
                                tint = if (word.saved) GoldDark else DarkGreen
                            )
                        }
                    }
                }
                Column(horizontalAlignment = Alignment.End) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text(
                            text = word.level,
                            style = MaterialTheme.typography.labelLarge,
                            color = GoldDark,
                            fontWeight = FontWeight.Bold
                        )
                        Text(" · ", color = TextSecondary)
                        Text(
                            text = word.spanish,
                            style = MaterialTheme.typography.titleLarge,
                            color = DarkGreen,
                            fontWeight = FontWeight.ExtraBold
                        )
                    }
                    if (word.phonetic.isNotBlank()) {
                        Text(
                            text = "/${word.phonetic}/",
                            style = MaterialTheme.typography.bodyMedium,
                            color = TextSecondary
                        )
                    }
                    Text(
                        text = word.arabic,
                        style = MaterialTheme.typography.titleMedium,
                        color = DarkGreen,
                        fontWeight = FontWeight.Bold
                    )
                }
            }

            if (word.exampleEs.isNotBlank()) {
                Spacer(Modifier.height(12.dp))
                Surface(
                    shape = RoundedCornerShape(14.dp),
                    color = CreamSurfaceMuted,
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable { onSpeak(word.exampleEs, 0.9f) }
                ) {
                    Column(modifier = Modifier.padding(12.dp)) {
                        Text(
                            text = word.exampleEs,
                            style = MaterialTheme.typography.bodyLarge,
                            color = DarkGreen,
                            fontWeight = FontWeight.Medium
                        )
                        if (word.exampleAr.isNotBlank()) {
                            Spacer(Modifier.height(4.dp))
                            Text(
                                text = word.exampleAr,
                                style = MaterialTheme.typography.bodyMedium,
                                color = TextSecondary
                            )
                        }
                    }
                }
            }

            Spacer(Modifier.height(10.dp))
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(word.categoryAr, style = MaterialTheme.typography.labelMedium, color = TextSecondary)
                Surface(
                    shape = RoundedCornerShape(10.dp),
                    color = if (word.mastered) DarkGreen else CreamSurfaceMuted,
                    modifier = Modifier.clickable { onToggleMastered(word.id, word.mastered) }
                ) {
                    Text(
                        text = if (word.mastered) "متعلَّمة ✓" else "تحديد كمتعلَّمة",
                        style = MaterialTheme.typography.labelMedium,
                        color = if (word.mastered) GoldPrimary else DarkGreen,
                        fontWeight = FontWeight.Bold,
                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 5.dp)
                    )
                }
            }
        }
    }
}

@Composable
private fun VocabFlipCard(
    word: VocabWordEntity,
    onSpeak: (String, Float) -> Unit,
    onToggleSave: (String, Boolean) -> Unit,
    onToggleMastered: (String, Boolean) -> Unit
) {
    var flipped by remember { mutableStateOf(false) }
    Card(
        shape = RoundedCornerShape(22.dp),
        colors = CardDefaults.cardColors(containerColor = if (flipped) DarkGreen else Color.White),
        border = BorderStroke(1.dp, if (flipped) GoldPrimary else CreamBorder),
        modifier = Modifier
            .fillMaxWidth()
            .clickable { flipped = !flipped }
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(20.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                CefrBadge(level = word.level)
                Row {
                    Icon(
                        imageVector = Icons.Rounded.VolumeUp,
                        contentDescription = null,
                        tint = if (flipped) GoldPrimary else DarkGreen,
                        modifier = Modifier
                            .size(22.dp)
                            .clickable { onSpeak(word.spanish, 0.9f) }
                    )
                    Spacer(Modifier.width(12.dp))
                    Icon(
                        imageVector = if (word.saved) Icons.Rounded.Bookmark else Icons.Rounded.BookmarkBorder,
                        contentDescription = null,
                        tint = if (flipped || word.saved) GoldPrimary else DarkGreen,
                        modifier = Modifier
                            .size(22.dp)
                            .clickable { onToggleSave(word.id, word.saved) }
                    )
                }
            }
            Spacer(Modifier.height(14.dp))
            if (!flipped) {
                Text(word.spanish, style = MaterialTheme.typography.headlineMedium, color = DarkGreen, fontWeight = FontWeight.ExtraBold)
                if (word.phonetic.isNotBlank()) {
                    Text("/${word.phonetic}/", style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                }
                Spacer(Modifier.height(8.dp))
                Text("اضغط لقلب البطاقة وإظهار المعنى", style = MaterialTheme.typography.labelMedium, color = GoldDark)
            } else {
                Text(word.arabic, style = MaterialTheme.typography.headlineMedium, color = GoldPrimary, fontWeight = FontWeight.ExtraBold)
                if (word.exampleEs.isNotBlank()) {
                    Spacer(Modifier.height(8.dp))
                    Text(word.exampleEs, style = MaterialTheme.typography.bodyLarge, color = Color.White)
                    Text(word.exampleAr, style = MaterialTheme.typography.bodyMedium, color = CreamBackground.copy(alpha = 0.8f))
                }
                Spacer(Modifier.height(10.dp))
                Surface(
                    shape = RoundedCornerShape(10.dp),
                    color = GoldPrimary,
                    modifier = Modifier.clickable { onToggleMastered(word.id, word.mastered) }
                ) {
                    Text(
                        text = if (word.mastered) "متعلَّمة ✓" else "تحديد كمتعلَّمة",
                        color = DarkGreen,
                        fontWeight = FontWeight.Bold,
                        modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp)
                    )
                }
            }
        }
    }
}
