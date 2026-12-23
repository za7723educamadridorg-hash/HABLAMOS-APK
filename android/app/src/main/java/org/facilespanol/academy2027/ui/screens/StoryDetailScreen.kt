package org.facilespanol.academy2027.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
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
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.BookmarkAdd
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Quiz
import androidx.compose.material.icons.rounded.VolumeUp
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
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
import androidx.compose.ui.unit.sp
import org.facilespanol.academy2027.data.StoryItem
import org.facilespanol.academy2027.ui.theme.CreamBackground
import org.facilespanol.academy2027.ui.theme.CreamBorder
import org.facilespanol.academy2027.ui.theme.CreamSurfaceMuted
import org.facilespanol.academy2027.ui.theme.DarkGreen
import org.facilespanol.academy2027.ui.theme.GoldDark
import org.facilespanol.academy2027.ui.theme.GoldPrimary
import org.facilespanol.academy2027.ui.theme.RubyRed
import org.facilespanol.academy2027.ui.theme.TextSecondary

@Composable
fun StoryDetailScreen(
    story: StoryItem?,
    onBack: () -> Unit,
    onSpeak: (String, Float) -> Unit,
    onMarkRead: (String) -> Unit,
    onSaveVocab: (String, String, String) -> Unit,
    onStartQuiz: (StoryItem) -> Unit
) {
    if (story == null) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .background(CreamBackground)
                .padding(24.dp),
            verticalArrangement = Arrangement.Center,
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Text("القصة غير موجودة", style = MaterialTheme.typography.titleLarge)
            Spacer(Modifier.height(12.dp))
            BackToHomeButton(onClick = onBack, label = "رجوع")
        }
        return
    }

    var savedNotice by remember { mutableStateOf("") }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(CreamBackground),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                BackToHomeButton(onClick = onBack, label = "المكتبة")
                CefrBadge(level = story.level)
            }
        }

        item {
            Card(
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, RubyRed.copy(alpha = 0.35f)),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(18.dp)) {
                    Text(
                        text = story.categoryAr,
                        style = MaterialTheme.typography.labelMedium,
                        color = RubyRed,
                        fontWeight = FontWeight.Bold
                    )
                    Spacer(Modifier.height(4.dp))
                    Text(
                        text = story.titleEs,
                        style = MaterialTheme.typography.headlineMedium,
                        color = DarkGreen
                    )
                    Text(
                        text = story.titleAr,
                        style = MaterialTheme.typography.titleMedium,
                        color = TextSecondary
                    )
                    Spacer(Modifier.height(10.dp))
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        OutlinedButton(
                            onClick = { onSpeak(story.contentEs, 1.0f) },
                            border = BorderStroke(1.dp, DarkGreen),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Icon(Icons.Rounded.VolumeUp, contentDescription = null, tint = DarkGreen, modifier = Modifier.size(16.dp))
                            Spacer(Modifier.width(4.dp))
                            Text("طبيعي", color = DarkGreen)
                        }
                        OutlinedButton(
                            onClick = { onSpeak(story.contentEs, 0.6f) },
                            border = BorderStroke(1.dp, GoldDark),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Icon(Icons.Rounded.VolumeUp, contentDescription = null, tint = GoldDark, modifier = Modifier.size(16.dp))
                            Spacer(Modifier.width(4.dp))
                            Text("بطيء", color = GoldDark)
                        }
                    }
                    Spacer(Modifier.height(14.dp))
                    Text(
                        text = story.contentEs,
                        style = MaterialTheme.typography.bodyLarge,
                        color = DarkGreen,
                        lineHeight = 26.sp
                    )
                    Spacer(Modifier.height(14.dp))
                    Card(
                        shape = RoundedCornerShape(14.dp),
                        colors = CardDefaults.cardColors(containerColor = CreamSurfaceMuted),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(modifier = Modifier.padding(12.dp)) {
                            Text("ملخص القصة:", style = MaterialTheme.typography.labelLarge, color = DarkGreen)
                            Spacer(Modifier.height(4.dp))
                            Text(story.summaryAr, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                        }
                    }
                }
            }
        }

        // Story Vocabulary
        if (story.vocabulary.isNotEmpty()) {
            item {
                Text(
                    text = "مفردات القصة (اضغط لحفظها)",
                    style = MaterialTheme.typography.titleMedium,
                    color = DarkGreen,
                    fontWeight = FontWeight.Bold
                )
            }
            if (savedNotice.isNotBlank()) {
                item {
                    Text(
                        text = savedNotice,
                        style = MaterialTheme.typography.labelLarge,
                        color = DarkGreen
                    )
                }
            }
            items(story.vocabulary) { v ->
                Card(
                    shape = RoundedCornerShape(14.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    border = BorderStroke(1.dp, CreamBorder),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Row(
                        modifier = Modifier.padding(12.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text(v.spanish, style = MaterialTheme.typography.titleMedium, color = DarkGreen, fontWeight = FontWeight.Bold)
                            Text(v.arabic, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                        }
                        Row {
                            OutlinedButton(
                                onClick = { onSpeak(v.spanish, 0.9f) },
                                border = BorderStroke(1.dp, CreamBorder),
                                shape = RoundedCornerShape(10.dp),
                                contentPadding = PaddingValues(horizontal = 10.dp, vertical = 6.dp)
                            ) {
                                Icon(Icons.Rounded.VolumeUp, contentDescription = null, tint = DarkGreen, modifier = Modifier.size(16.dp))
                            }
                            Spacer(Modifier.width(6.dp))
                            OutlinedButton(
                                onClick = {
                                    onSaveVocab(v.spanish, v.arabic, story.level)
                                    savedNotice = "تم حفظ «${v.spanish}» في المفردات المحفوظة."
                                },
                                border = BorderStroke(1.dp, GoldDark),
                                shape = RoundedCornerShape(10.dp),
                                contentPadding = PaddingValues(horizontal = 10.dp, vertical = 6.dp)
                            ) {
                                Icon(Icons.Rounded.BookmarkAdd, contentDescription = null, tint = GoldDark, modifier = Modifier.size(16.dp))
                            }
                        }
                    }
                }
            }
        }

        // Actions
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Button(
                    onClick = { onMarkRead(story.id) },
                    colors = ButtonDefaults.buttonColors(
                        containerColor = DarkGreen,
                        contentColor = GoldPrimary
                    ),
                    shape = RoundedCornerShape(14.dp),
                    modifier = Modifier.weight(1f)
                ) {
                    Icon(Icons.Rounded.CheckCircle, contentDescription = null, modifier = Modifier.size(18.dp))
                    Spacer(Modifier.width(6.dp))
                    Text(if (story.isRead) "تمت القراءة" else "تحديد كمقروءة")
                }
                if (story.questions.isNotEmpty()) {
                    Button(
                        onClick = { onStartQuiz(story) },
                        colors = ButtonDefaults.buttonColors(
                            containerColor = RubyRed,
                            contentColor = Color.White
                        ),
                        shape = RoundedCornerShape(14.dp),
                        modifier = Modifier.weight(1f)
                    ) {
                        Icon(Icons.Rounded.Quiz, contentDescription = null, modifier = Modifier.size(18.dp))
                        Spacer(Modifier.width(6.dp))
                        Text("اختبار الفهم")
                    }
                }
            }
        }

        item { Spacer(Modifier.height(14.dp)) }
    }
}
