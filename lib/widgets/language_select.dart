import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/widgets/dark_theme.dart';

class LanguageSelect extends StatefulWidget {
  const LanguageSelect({super.key});

  @override
  State<StatefulWidget> createState() => _LanguageSelectState();
}

class _LanguageSelectState extends State<LanguageSelect> {
  final TextEditingController controller = TextEditingController();
  final List<DropdownMenuEntry<_Language>> languageEntries = [];
  _Language? selectedLanguage = _Language.english;

  @override
  void initState() {
    super.initState();

    controller.addListener(() {
      controller.clear();
    });

    for (final language in _Language.values) {
      languageEntries.add(DropdownMenuEntry<_Language>(
        value: language,
        label: language.label,
        leadingIcon: Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Image.asset(
              'icons/flags/${language.code}.png',
              width: 24,
              height: 24,
            ),
          ],
        ),
      ));
    }
  }

  @override
  Widget build(BuildContext context) {
    final selectedIconNode = Padding(
      padding: const EdgeInsets.only(left: 8, right: 8),
      child: Image.asset(
        'icons/flags/${selectedLanguage?.code}.png',
        width: 24,
        height: 24,
      ),
    );

    return Theme(
      data: Theme.of(context).copyWith(
        colorScheme: DarkTheme.of(context).colorScheme,
      ),
      child: DropdownMenu(
        dropdownMenuEntries: languageEntries,
        controller: controller,
        width: 90,
        inputDecorationTheme:
            const InputDecorationTheme(border: InputBorder.none),
        trailingIcon: Row(
          children: [
            selectedIconNode,
            const Icon(Icons.arrow_drop_down),
          ],
        ),
        selectedTrailingIcon: Row(
          children: [
            selectedIconNode,
            const Icon(Icons.arrow_drop_up),
          ],
        ),
        onSelected: (_Language? language) {
          setState(() {
            selectedLanguage = language;
          });
        },
      ),
    );
  }
}

enum _Language {
  italian('it', 'Italiano'),
  english('gb', 'English'),
  german('de', 'Deutsch'),
  russian('ru', 'Русский');

  final String code;
  final String label;

  const _Language(this.code, this.label);
}
