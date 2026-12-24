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
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.CompareArrows
import androidx.compose.material.icons.rounded.Quiz
import androidx.compose.material.icons.rounded.VolumeUp
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import org.facilespanol.academy2027.data.AcademyContentLoader
import org.facilespanol.academy2027.data.DiffComparisonItem
import org.facilespanol.academy2027.ui.theme.CreamBackground
import org.facilespanol.academy2027.ui.theme.CreamBorder
import org.facilespanol.academy2027.ui.theme.CreamSurfaceMuted
import org.facilespanol.academy2027.ui.theme.GoldBright
import org.facilespanol.academy2027.ui.theme.GoldDark
import org.facilespanol.academy2027.ui.theme.GoldPrimary
import org.facilespanol.academy2027.ui.theme.GoldSoft
import org.facilespanol.academy2027.ui.theme.MutedGreen
import org.facilespanol.academy2027.ui.theme.NavyDeep
import org.facilespanol.academy2027.ui.theme.NavyLight
import org.facilespanol.academy2027.ui.theme.NavyMid
import org.facilespanol.academy2027.ui.theme.RubyRed
import org.facilespanol.academy2027.ui.theme.RubyRedSoft
import org.facilespanol.academy2027.ui.theme.TextSecondary
import org.facilespanol.academy2027.ui.theme.TurquoiseAccent

@Composable
fun DiffDictionaryScreen(
    completedDiffIds: Set<String>,
    onSpeak: (String, Float) -> Unit,
    onStartDiffQuiz: (DiffComparisonItem) -> Unit,
    onBack: () -> Unit
) {
    val context = LocalContext.current
    var itemsList by remember { mutableStateOf<List<DiffComparisonItem>>(emptyList()) }
    var activeItem by remember { mutableStateOf<DiffComparisonItem?>(null) }
    var loading by remember { mutableStateOf(true) }

    LaunchedEffect(Unit) {
        itemsList = AcademyContentLoader.loadDiffComparisons(context)
        loading = false
    }

    if (loading) {
        Column(
            modifier = Modifier.fillMaxSize().background(CreamBackground),
            verticalArrangement = Arrangement.Center,
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            CircularProgressIndicator(color = GoldPrimary)
        }
        return
    }

    val current = activeItem
    if (current != null) {
        LazyColumn(
            modifier = Modifier.fillMaxSize().background(CreamBackground),
            contentPadding = PaddingValues(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            item {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    IconButton(onClick = { activeItem = null }) {
                        Icon(Icons.AutoMirrored.Rounded.ArrowBack, contentDescription = "Back", tint = NavyDeep)
                    }
                    Column(modifier = Modifier.weight(1f)) {
                        Text(current.titleEs, style = MaterialTheme.typography.titleLarge, color = NavyDeep, fontWeight = FontWeight.ExtraBold)
                        Text("${current.titleAr} · ${current.cefrRange}", style = MaterialTheme.typography.labelMedium, color = GoldDark)
                    }
                }
            }

            item {
                Card(
                    shape = RoundedCornerShape(18.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    border = BorderStroke(1.dp, GoldPrimary.copy(alpha = 0.55f)),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                        Text(current.summaryAr, style = MaterialTheme.typography.bodyLarge, color = NavyDeep)
                        Surface(shape = RoundedCornerShape(12.dp), color = CreamSurfaceMuted, modifier = Modifier.fillMaxWidth()) {
                            Text(current.formulaA, color = NavyDeep, style = MaterialTheme.typography.bodyMedium, fontWeight = FontWeight.Bold, modifier = Modifier.padding(10.dp))
                        }
                        Surface(shape = RoundedCornerShape(12.dp), color = GoldSoft, modifier = Modifier.fillMaxWidth()) {
                            Text(current.formulaB, color = GoldDark, style = MaterialTheme.typography.bodyMedium, fontWeight = FontWeight.Bold, modifier = Modifier.padding(10.dp))
                        }
                    }
                }
            }

            item {
                Text("أمثلة في سياقها الحقيقي:", style = MaterialTheme.typography.titleMedium, color = NavyDeep, fontWeight = FontWeight.ExtraBold)
            }
            items(current.examples) { ex ->
                Card(
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    border = BorderStroke(1.dp, CreamBorder),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(ex.tag, style = MaterialTheme.typography.labelMedium, color = TurquoiseAccent, fontWeight = FontWeight.Bold)
                            IconButton(onClick = { onSpeak(ex.es, 0.9f) }, modifier = Modifier.size(30.dp)) {
                                Icon(Icons.Rounded.VolumeUp, contentDescription = "Listen", tint = NavyDeep, modifier = Modifier.size(18.dp))
                            }
                        }
                        CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                            Text(ex.es, style = MaterialTheme.typography.bodyLarge, color = NavyDeep, fontWeight = FontWeight.SemiBold)
                        }
                        Text(ex.ar, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                    }
                }
            }

            if (current.commonMistakes.isNotEmpty()) {
                item {
                    Text("أخطاء شائعة يجب تجنّبها:", style = MaterialTheme.typography.titleMedium, color = RubyRed, fontWeight = FontWeight.ExtraBold)
                }
                items(current.commonMistakes) { m ->
                    Card(
                        shape = RoundedCornerShape(16.dp),
                        colors = CardDefaults.cardColors(containerColor = RubyRedSoft),
                        border = BorderStroke(1.dp, RubyRed.copy(alpha = 0.4f)),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                            CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                                Text("✗ ${m.wrong}", color = RubyRed, style = MaterialTheme.typography.bodyMedium, fontWeight = FontWeight.Bold)
                                Text("✓ ${m.right}", color = MutedGreen, style = MaterialTheme.typography.bodyMedium, fontWeight = FontWeight.Bold)
                            }
                            Text(m.whyAr, color = NavyDeep, style = MaterialTheme.typography.bodyMedium)
                        }
                    }
                }
            }

            item {
                Button(
                    onClick = { onStartDiffQuiz(current) },
                    colors = ButtonDefaults.buttonColors(containerColor = NavyDeep, contentColor = GoldBright),
                    shape = RoundedCornerShape(16.dp),
                    modifier = Modifier.fillMaxWidth().height(50.dp)
                ) {
                    Icon(Icons.Rounded.Quiz, contentDescription = null)
                    Spacer(Modifier.size(8.dp))
                    Text("اختبر فهمك في هذا الفرق (${current.quiz.size} أسئلة)", fontWeight = FontWeight.ExtraBold)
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
                        Text("Diccionario de Diferencias", style = MaterialTheme.typography.titleLarge, color = GoldBright, fontWeight = FontWeight.ExtraBold)
                    }
                    Text("قاموس الفروق الدقيقة بين التعابير المربكة", style = MaterialTheme.typography.titleMedium, color = Color.White, fontWeight = FontWeight.Bold)
                    Text("Ser/Estar · Por/Para · Saber/Conocer · Muy/Mucho · Desde/Desde hace وغيرها مع تمارين.", style = MaterialTheme.typography.bodyMedium, color = Color.White.copy(alpha = 0.85f))
                }
            }
        }

        items(itemsList, key = { it.id }) { diff ->
            val done = diff.id in completedDiffIds
            Card(
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, if (done) GoldPrimary else CreamBorder),
                modifier = Modifier.fillMaxWidth().clickable { activeItem = diff }
            ) {
                Row(
                    modifier = Modifier.padding(16.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Surface(
                        shape = RoundedCornerShape(12.dp),
                        color = if (done) GoldSoft else CreamSurfaceMuted,
                        modifier = Modifier.size(46.dp)
                    ) {
                        Icon(
                            imageVector = if (done) Icons.Rounded.CheckCircle else Icons.Rounded.CompareArrows,
                            contentDescription = null,
                            tint = if (done) GoldDark else NavyDeep,
                            modifier = Modifier.padding(11.dp)
                        )
                    }
                    Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(3.dp)) {
                        CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                            Text(diff.titleEs, style = MaterialTheme.typography.titleMedium, color = NavyDeep, fontWeight = FontWeight.ExtraBold)
                        }
                        Text(diff.titleAr, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                        Text("${diff.cefrRange} · ${diff.quiz.size} تمارين تطبيقية", style = MaterialTheme.typography.labelSmall, color = TurquoiseAccent)
                    }
                }
            }
        }
        item { Spacer(Modifier.height(10.dp)) }
    }
}
